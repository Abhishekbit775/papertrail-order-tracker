import { PrismaClient, Service, Stage } from '@prisma/client';
const prisma=new PrismaClient();
const rows=[
['PT-1001','Asha Menon','asha.menon@example.com','POLICE_CERT','2026-12-24','SUBMITTED','2026-12-30',null,null,null],
['PT-1002','Daniel Okoro','daniel.okoro@example.com','APOSTILLE','2026-12-31','DOCS_CHECKED','2027-01-04','2027-01-13',null,null],
['PT-1003','Mei Tanaka','mei.tanaka@example.com','FINGERPRINT','2027-01-07','RECEIVED','2027-01-07',null,null,null],
['PT-1004','Lucas Pereira','lucas.pereira@example.com','POLICE_CERT','2027-01-04','ON_HOLD','2027-01-06',null,'RECEIVED','Passport scan unreadable'],
['PT-1005','Sara Haddad','sara.haddad@example.com','APOSTILLE','2026-12-21','DELIVERED','2027-01-05',null,null,null],
['PT-1006','Tom Becker','tom.becker@example.com','POLICE_CERT','2027-01-02','SUBMITTED','2027-01-08','2027-01-29',null,null],
['PT-1007','Priya Nair','priya.nair@example.com','FINGERPRINT','2027-01-08','RECEIVED','2027-01-08','2027-01-12',null,null],
['PT-1008','Priya Nair','priya.nair@example.com','FINGERPRINT','2027-01-08','RECEIVED','2027-01-08','2027-01-12',null,null],
['PT-1009','Owen Clarke','owen.clarke@example.com','POLICE_CERT','2026-12-23','ON_HOLD','2026-12-29','2027-01-20','DOCS_CHECKED',null],
['PT-1010','Elif Kaya','elif.kaya@example.com','APOSTILLE','2026-12-30','ISSUED','2027-01-08',null,null,null],
['PT-1011','Noah Fischer','noah.fischer@example.com','POLICE_CERT','2027-01-08','RECEIVED','2027-01-08','2027-01-14',null,null],
['PT-1012','Grace Mwangi','grace.mwangi@example.com','FINGERPRINT','2027-01-05','DOCS_CHECKED','2027-01-06',null,null,null]
] as const;
async function main(){await prisma.history.deleteMany();await prisma.order.deleteMany();for(const r of rows){const o=await prisma.order.create({data:{reference:r[0],customerName:r[1],email:r[2],service:r[3] as Service,receivedOn:new Date(r[4]+'T00:00:00Z'),stage:r[5] as Stage,stageSince:new Date(r[6]+'T00:00:00Z'),neededBy:r[7]?new Date(r[7]+'T00:00:00Z'):null,heldFrom:r[8]?r[8] as Stage:null,holdReason:r[9]}});await prisma.history.create({data:{orderId:o.id,action:'SEEDED',toStage:o.stage,actor:'System'}});}}
main().finally(()=>prisma.$disconnect());
