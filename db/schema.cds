namespace cap.l2l.first.project;

using { cuid, managed } from '@sap/cds/common';

entity Customers : cuid, managed {
    name    : String(100) @description : 'Customer Name';
    age     : Integer     @description : 'Customer Age';
    orders   : Association to many Orders on orders.customer = $self;
}

entity Orders : cuid, managed {
    amount    : Decimal;
    customer  : Association to Customers;
    nf        : Association to one NFs on nf.order = $self;
}

entity NFs {
    key id      : String;
        order   : Association to Orders;
}