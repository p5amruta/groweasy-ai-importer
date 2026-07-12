const fs = require("fs");
const csv = require("csv-parser");

const { askGroq } = require("../services/groqService");
const { buildPrompt } = require("../prompts/crmPrompt");
const { createBatches } = require("../utils/batchProcessor");
const { validateRecords } = require("../validators/crmValidator");

const uploadCSV = (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No CSV file uploaded.",
    });
  }

  const records = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => {
      records.push(data);
    })
    .on("end", async () => {
      try {
        // Create batches of 25 records
        const batches = createBatches(records, 25);

        const finalRecords = [];
        const failedBatches = [];

        // Process each batch
        for (let i = 0; i < batches.length; i++) {
          const batch = batches[i];

          try {
            console.log(
              `Processing Batch ${i + 1}/${batches.length}`
            );

            const prompt = buildPrompt(batch);

            const aiResponse = await askGroq(prompt);

            // Remove markdown if AI accidentally returns it
            const cleanResponse = aiResponse
              .replace(/```json/g, "")
              .replace(/```/g, "")
              .trim();

            const parsedBatch = JSON.parse(cleanResponse);
            console.log("========== RAW AI OUTPUT ==========");
            console.dir(parsedBatch, { depth: null });
            console.log("===================================");

            if (
              parsedBatch.records &&
              Array.isArray(parsedBatch.records)
            ) {
              const validatedRecords = validateRecords(parsedBatch.records);
              console.log("========== AFTER VALIDATION ==========");
            console.dir(validatedRecords, { depth: null });
            console.log("======================================");

            finalRecords.push(...validatedRecords);
            }
          } catch (error) {
            console.error(
              `Batch ${i + 1} Failed`
            );

            console.error(error.message);

            failedBatches.push(i + 1);
          }
        }

        console.log("=================================");
        console.log("CSV Processing Completed");
        console.log(`Total Records : ${records.length}`);
        console.log(`Imported      : ${finalRecords.length}`);
        console.log(
          `Skipped       : ${
            records.length - finalRecords.length
          }`
        );
        console.log(
          `Failed Batches: ${failedBatches.length}`
        );
        console.log("=================================");

        // Delete uploaded CSV file
        fs.unlink(req.file.path, (err) => {
          if (err) {
            console.error(
              "Failed to delete uploaded file:",
              err
            );
          }
        });

        return res.status(200).json({
          success: true,
          message: "CSV processed successfully.",

          totalParsed: records.length,
          totalImported: finalRecords.length,
          totalSkipped:
            records.length - finalRecords.length,

          totalBatches: batches.length,
          failedBatches: failedBatches.length,
          failedBatchNumbers: failedBatches,

          records: finalRecords,
        });
      } catch (error) {
        console.error(error);

        // Delete uploaded CSV even if processing fails
        fs.unlink(req.file.path, () => {});

        return res.status(500).json({
          success: false,
          message: error.message,
        });
      }
    });
};

module.exports = {
  uploadCSV,
};