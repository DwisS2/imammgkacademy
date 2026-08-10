import { createHash } from "node:crypto";
import { db, dbClient } from "../db";
import { aiKnowledgeSources } from "../db/schema";

const definitions = [
  { module: "theory", sourceType: "external_material", sourceKey: "migii", title: "Teori JLPT Migii", packageFeature: "theory" },
  { module: "jlpt_practice", sourceType: "question_bank", sourceKey: "learntowork", title: "JLPT Practice LearnToWork", packageFeature: "practice-test" },
  { module: "jlpt_mock", sourceType: "question_bank", sourceKey: "nihonez", title: "JLPT Mock Nihonez", packageFeature: "practice-test" },
  { module: "kaigo", sourceType: "question_bank", sourceKey: "kaigofukushi", title: "Kaigo Fukushi", packageFeature: "kaigofukushi-tryout" },
  { module: "mogi", sourceType: "question_bank", sourceKey: "mogi", title: "Mogi Kaigo", packageFeature: "kaigofukushi-mogi" },
  { module: "flashcard", sourceType: "learning_cards", sourceKey: "platform", title: "Flashcard Platform", packageFeature: "flashcard" },
  { module: "video", sourceType: "video_transcript", sourceKey: "platform", title: "Video Learning Transcripts", packageFeature: "video-learning" },
  { module: "kokushi_pdf", sourceType: "pdf_text", sourceKey: "platform", title: "Kokushi PDF Text", packageFeature: "kokushi-navi" },
];

async function main() {
  try {
    for (const source of definitions) {
      const checksum = createHash("sha256").update(JSON.stringify(source)).digest("hex");
      await db.insert(aiKnowledgeSources).values({ ...source, rightsStatus: "unverified", indexEligible: false, published: false, contentVersion: "registry-v1", checksum }).onConflictDoUpdate({ target: [aiKnowledgeSources.module, aiKnowledgeSources.sourceType, aiKnowledgeSources.sourceKey], set: { title: source.title, packageFeature: source.packageFeature, checksum, updatedAt: new Date() } });
    }
    console.log(`Registered ${definitions.length} AI sources as unverified and disabled.`);
  } finally {
    await dbClient.end();
  }
}

void main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
