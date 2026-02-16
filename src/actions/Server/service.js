import { collections, dbconnect } from "@/lib/dbconnect";
import { ObjectId } from "mongodb";

export const getServiceData = async () => {
  const services = await dbconnect(collections.SERVICE).find().toArray();
  return services;
};

export const homeSesrvice = async () => {
  const services = await dbconnect(collections.SERVICE).find().toArray();
  return services;
};

export const getSingledata = async (id) => {

  const query = { _id: new ObjectId(id) };

  const product = await dbconnect(collections.SERVICE).findOne(query);

  return { ...product, _id: product._id.toString() } || {};
};