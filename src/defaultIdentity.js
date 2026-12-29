export default {
  name: { application: "id", mysql: "id", mongodb: "_id" },
  description: "Group record identity",
  primaryKey: true,
  possibleTypes: [
    {
      application: { type: "text", maxLength: 255, required: true },
      mysql: { type: "varchar", maxLength: 255, required: true },
      mongodb: {
        type: "BSONObjectId",
        maxLength: 24,
        required: true,
        autoGenerate: true,
      },
    },
    {
      application: { type: "number", required: true },
      mysql: { type: "bigint", required: true, autoIncrement: true },
    },
  ],
};
