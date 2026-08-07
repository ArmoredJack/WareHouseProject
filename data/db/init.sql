CREATE TABLE IF NOT EXISTS category
(
    id serial not null,
    descr  varchar(255) not null,

    constraint category_pk
        primary key (id)
);

CREATE TABLE IF NOT EXISTS subcategory
(
    id serial not null,
    descr varchar(255) not null,

    constraint subcategory_pk
        primary key (id)
);

CREATE TABLE IF NOT EXISTS position
(
    id serial not null,
    descr varchar(255) not null,
    image varchar,

    constraint position_pk
        primary key (id)
);


CREATE TABLE IF NOT EXISTS product
(
    id      serial  not null,
    brand   varchar(255) not null,
    prodName    varchar(255) not null,
    category_id int REFERENCES category ON DELETE RESTRICT,
    subcategory_id int REFERENCES subcategory ON DELETE RESTRICT,
    quantity int not null,
    position_id int REFERENCES position ON DELETE RESTRICT,
    barcode varchar(30) not null,

    constraint product_pk
        primary key (id)
);



CREATE TABLE IF NOT EXISTS cameraDetails
(
    product_id int REFERENCES product ON DELETE CASCADE,
    category_id int REFERENCES category ON DELETE RESTRICT,
    descr varchar(255) not null,
    isPoe boolean not null,
    isCoax boolean not null,
    isEthernet boolean not null,
    

    constraint cameraDetails_pk
        primary key (product_id)
);


CREATE TABLE IF NOT EXISTS people
(
    username varchar(255) not null,
    password varchar(255) not null,
    role varchar(255) not null REFERENCES roles ON DELETE RESTRICT,
    email varchar(255) not null,

    constraint people_pk
        primary key (username)
);


CREATE TABLE IF NOT EXISTS roles
(
    name varchar(255) not null,
    description varchar not null,

    constraint roles_pk
        primary key (name)
);




