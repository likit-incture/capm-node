const cds = require('@sap/cds')
 
module.exports = class MyService extends cds.ApplicationService { init() {
 
  const { book } = cds.entities('MyService')
 
  this.before (['CREATE', 'UPDATE'], book, async (req) => {
    console.log('Before CREATE/UPDATE book', req.data)
  })
  this.after ('READ', book, async (book, req) => {
    console.log('After READ book', book)
  })
 
this.on('callExternalAPI', async (_, req) => {
  try {
    const response = await fetch(
      'https://services.odata.org/v4/northwind/northwind.svc/Products',
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      }
    );
 
    if (!response.ok) {
      return req.error(response.status, 'Failed to fetch external API');
    }
 
    const data = await response.json();
 
    // OData responses → data.value contains actual records
    console.log(data.value);
    return data.value;
 
  } catch (e) {
    console.error(e);
    return "API CALL FAILED";
  }
});
 
this.on('buyBook',async(_,req)=>{
  try{
      let { book:id, quantity } = req.data
    let book = await SELECT.one.from (Books, id, b => b.stock)
 
    // Validate input data
    if (!book) return req.error (404, `Book #${id} doesn't exist`)
    if (quantity < 1) return req.error (400, `quantity has to be 1 or more`)
    if (!book.stock || quantity > book.stock) return req.error (409, `${quantity} exceeds stock for book #${id}`)
 
    // Reduce stock in database and return updated stock value
    await UPDATE (Books, id) .with ({ stock: book.stock -= quantity })
    return book.quantity;
  }
  catch(e){
    console.log(error.message);
    return 0;
  }
})
  return super.init()
}}
 
 