import multer from "multer";

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const permitidos = ["image/jpeg", "image/png", "image/webp"];
        if (!permitidos.includes(file.mimetype)) {
            return cb(new Error("Envie uma imagem JPG, PNG ou WebP."));
        }
        cb(null, true);
    }
});

export function receberImagem(req, res, next) {
    upload.single("imagem")(req, res, (error) => {
        if (error) {
            return res.status(400).json({
                mensagem: error.message === "File too large"
                    ? "A imagem deve ter no máximo 5 MB."
                    : error.message
            });
        }
        next();
    });
}