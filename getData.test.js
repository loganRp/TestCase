const fetchData = require('./getData');

test('fetchData should return data from the given URL', () => { 
    try{
        fetchData((done) => {
            expect(done).toBe("hello");
        });
    }catch(e){
        done(e);
    }
})