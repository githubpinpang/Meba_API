const multer = require('multer');

const Storage = multer.diskStorage({
    destination: function(req, file, cb){
          cb(null, "uploads/")
    },
    filename: function(req, file, cb){
              cb(null, Date.now() + '-' + file.originalname);
    }
            
});

const uploadd = multer({storage: Storage});

module.exports = uploadd;