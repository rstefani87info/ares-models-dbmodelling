export const createdAt = {
  name: { application: "createdAt", mysql: "created_at", mongodb: "createdAt" },
  description: "Creation timestamp UTC",
  possibleTypes: [
    {
      application: { type: "datetime", required: true },
      mysql: { type: "datetime", required: true },
      mongodb: { type: "date", required: true },
    },
  ],
};
export const updatedAt = {
  name: { application: "updatedAt", mysql: "updated_at", mongodb: "updatedAt" },
  description: "Last update timestamp UTC",
  possibleTypes: [
    {
      application: { type: "datetime", required: true },
      mysql: { type: "datetime", required: true },
      mongodb: { type: "date", required: true },
    },
  ],
};
