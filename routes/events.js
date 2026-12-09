const { Router } = require("express");
const router = Router();
const { validarJWT } = require("../middlewares/validarJWT");
const {
  actualizarEvento,
  crearEvento,
  eliminarEvento,
  getEventos,
} = require("../controllers/events");
const { check } = require("express-validator");
const { validarCampos } = require("../middlewares/validarCampos");
const { isDate } = require("../helpers/isDate");

//todas tienen que estar validads por el jwt

//obtener eventos
router.get("/", validarJWT, getEventos);

//crear eventos
router.post(
  "/",
  [
    check("title", "El titulo es obligatorio").not().isEmpty(),
    check("start", "La fecha de inicio es obligatorio").custom(isDate),
    check("end", "La fecha de fin es obligatorio").custom(isDate),
  ],
  validarCampos,
  validarJWT,
  crearEvento,
);

//actualizar eventos
router.put("/:id", validarJWT, actualizarEvento);

//elinar eventos
router.delete("/:id", validarJWT, eliminarEvento);

module.exports = router;
