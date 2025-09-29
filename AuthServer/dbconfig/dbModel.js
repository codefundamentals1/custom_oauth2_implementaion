const mongoose = require("mongoose");

// Client schema
const clientSchema = new mongoose.Schema(
  {
    client_id: {
      type: String,
      required: true,
      unique: true, // every client_id should be unique
    },
    client_secret: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true, 
      unique: true,
    },
    type: {
      type: String,
      enum: ["public", "confidential"], 
      required: true,
      unique: true,
    },
    redirect_urls: [
      {
        type: String,
        required: true,
        unique: true,
      },
    ],
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

// const redirectUrlSchema = new mongoose.Schema(
//   {
//     client_id: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Client",
//       required: true,
//     },
//     urls: [
//       {
//         type: String,
//         required: true,
//       },
//     ],
//   },
//   { versionKey: false }
// );

const Client = mongoose.model("Client", clientSchema);
// const RedirectUrl = mongoose.model("RedirectUrl", redirectUrlSchema);

module.exports = { Client };
