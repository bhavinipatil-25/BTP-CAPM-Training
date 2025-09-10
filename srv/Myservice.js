module.exports =  (cds) => {
     cds.on('hello', req => {
        return 'Welcome' + req.data.name;
     });
}