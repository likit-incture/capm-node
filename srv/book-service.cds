using {my.book as my} from '../db/schema';
 
service MyService {
 
    entity book as projection on my.Books;

    action buyBook() returns Integer;
 
function callExternalAPI() returns String;
 
}

 