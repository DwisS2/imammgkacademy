param(
  [Parameter(Mandatory = $true)]
  [string]$ScriptPath,
  [Parameter(Mandatory = $true)]
  [int]$ExpectedCount
)

$dataPath = "lib/kaigofukushi/imported-questions-kakomonn.json"
$source = Get-Content -LiteralPath $ScriptPath -Raw
$match = [regex]::Match(
  $source,
  "const content = (\{[\s\S]*?\});\r?\n\r?\nconst questions"
)

if (-not $match.Success) {
  throw "Content mapping not found in $ScriptPath"
}

$mappingJson = $match.Groups[1].Value
$mappingJson = [regex]::Replace(
  $mappingJson,
  "(?m)^(\s+)([1-5]):",
  '$1"$2":'
)
$mappingJson = [regex]::Replace($mappingJson, ",(\s*[}\]])", '$1')
$content = $mappingJson | ConvertFrom-Json -AsHashtable
$questions = Get-Content -LiteralPath $dataPath -Raw | ConvertFrom-Json

function ConvertTo-HtmlText([string]$Value) {
  return [System.Net.WebUtility]::HtmlEncode($Value)
}

function New-BilingualParagraph(
  [string]$Japanese,
  [string]$Indonesian,
  [string]$ClassName = ""
) {
  $classAttribute = if ($ClassName) {
    ' class="' + $ClassName + '"'
  } else {
    ""
  }

  return (
    "<p$classAttribute><strong>日本語：</strong>" +
    (ConvertTo-HtmlText $Japanese) +
    "<br><strong>Indonesia:</strong> " +
    (ConvertTo-HtmlText $Indonesian) +
    "</p>"
  )
}

$updated = 0

foreach ($question in $questions) {
  if (-not $content.ContainsKey($question.id)) {
    continue
  }

  $item = $content[$question.id]
  $html = '<div class="kaigo-id-explanation kaigo-id-manual">'

  foreach ($pair in $item.overview) {
    $html += New-BilingualParagraph $pair[0] $pair[1]
  }

  foreach ($choiceId in @("1", "2", "3", "4", "5")) {
    $pair = $item.choices[$choiceId]
    $className = "kaigo-id-choice"
    if ($choiceId -eq [string]$question.correctChoiceId) {
      $className += " is-correct"
    }
    $html += New-BilingualParagraph (
      $choiceId + "．" + $pair[0]
    ) (
      $choiceId + ". " + $pair[1]
    ) $className
  }

  $html += New-BilingualParagraph $item.point[0] $item.point[1] "kaigo-id-point"
  $html += "</div>"
  $question.explanation = $html
  $updated += 1
}

if ($updated -ne $ExpectedCount) {
  throw "Expected $ExpectedCount updates, got $updated"
}

$output = $questions | ConvertTo-Json -Depth 100
[System.IO.File]::WriteAllText(
  (Resolve-Path $dataPath),
  $output + [Environment]::NewLine,
  [System.Text.UTF8Encoding]::new($false)
)

Write-Output "Updated $updated questions from $ScriptPath."
