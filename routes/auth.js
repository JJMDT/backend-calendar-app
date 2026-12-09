const { Router } = require("express");
const { createUser, login, revalidarToken } = require("../controllers/auth");
const { check } = require("express-validator");
const { validarCampos } = require("../middlewares/validarCampos");
const router = Router();
const { validarJWT } = require("../middlewares/validarJWT");

router.get("/", (req, res) => {
  res.json({
    ok: true,
  });
});

router.post(
  "/new",
  [
    check("name", "El nombre es obligatorio").not().isEmpty(),
    check("email", "El email es obligatorio").not().isEmpty().isEmail(),
    check("password", "El password debe tener almenos 6 caracteres").isLength({
      min: 6,
    }),
    validarCampos,
  ],
  createUser,
);

router.post(
  "/",
  [
    check("email", "El email es obligatorio").not().isEmpty().isEmail(),
    check("password", "El password debe tener almenos 6 caracteres").isLength({
      min: 6,
    }),
    validarCampos,
  ],
  login,
);

router.get("/renew", validarJWT, revalidarToken);

module.exports = router;
