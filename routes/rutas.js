import { Router } from "express"
const router = Router()

var personas = ["Bryan", "Jorge", "Luis"]

router.get("/", function (req, res) {// esta es la ruta para la view de home 
	res.render("home", {personas})
})

router.get("/info", function (req, res) {// ruta sin parámetro
	res.render("info", {c: "default"})
})

router.get("/contacto", function (req, res) {// esta en la ruta para la view de contacto
	res.render("contacto")
})

router.post("/contacto", function (req, res) {
	var nombre = req.body.nombre
	var email = req.body.correo
	var mensaje = req.body.mensaje
	console.log("Nombre: " + nombre + " Email: " + email)
	res.render("respuesta",{nombre, email, mensaje}) 
})

router.get("/info/:c", function (req, res){// esta en la ruta para la view de acerca de nosotros
	var c = req.params.c
	console.log(c)
	res.render("info", {c: c})
})
export default router// 
