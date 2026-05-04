namespace my.book;
entity Books {
  key ID : UUID;
  title  : String(111);
  stock  : Integer;
}