import Realm from "realm";

export const FeelingSchema: Realm.ObjectSchema = {
  name: "Feeling",
  properties: {
    id: "string",
    emotions: "string[]",
    notes: "string",
    date: "date",
  },
  primaryKey: "id",
};