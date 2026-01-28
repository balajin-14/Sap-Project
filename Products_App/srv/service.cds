using { com.shop as db } from '../db/schema';

service ProductService {

  entity Products as projection on db.Products;

  entity Suppliers as projection on db.Suppliers;
}