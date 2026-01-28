using { cuid } from '@sap/cds/common';

namespace com.shop;

entity Products : cuid{

  name        : String(100);
  description : String(255);

  price       : Decimal(10,2);
  currency    : String(3) default 'INR';
  discount    : Decimal(5,2);
  taxRate     : Decimal(5,2);

  stock       : Integer;
  minStock    : Integer;
  status      : String enum {
    Active;
    Inactive;
    OutOfStock;
  };

  category    : String(50);
  brand       : String(50);
  sku         : String(40);

  imageUrl    : String(255);

  releaseDate : DateTime;

  supplier    : Association to Suppliers;
}

entity Suppliers : cuid{

  name        : String(100);
  email       : String(100);
  phone       : String(30);

  address     : String(255);
  city        : String(50);
  country     : String(50);

  supplierCode : String(30);
  rating       : Integer;
  active       : Boolean default true;

  products     : Association to many Products on products.supplier = $self;
}
