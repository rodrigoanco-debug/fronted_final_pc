**Proyecto Final Fronted**
-una tinda tecnologica necesita lanzar su plataforma de e-commerce. Se requiere desarrollar TechStore, una aplicacion React + TypeScript que permita a clientes explorar el catalogo de ´productos, agragarlos a favoritos y gestionar sus reseñas con autenticacion segura JWT
Funcionalidades requeridas:
1. sistema de autenticacion: 
-Pagina login(/login)
-formulario con campos: email/username y password
-asuma que los datos se ingresan correctamente 
-guardar token jwt en localStorage
-Redirigir a /dashboard despues del login exitoso
-link para ir a paginas de registro

-Pagina de Registro(/registro)
-Formulario con campos:username,email, password, full name
-link para ir a login 

2. Dashboard de productos
Listado de productos con paginacion
-Consumir endpoint GET de productos(paginado) 
-Mostrar lista de productos con:
-Nombre del producto
-Categoria
-Precio
-Stock disponible
-Badge indicando disponibilidad(DISPONIBLE, AGOTADO, PROXIMAMENTE)
-implementar paginacion con botones Previous/Next
-mostrar pagina actual y total de paginas
-manejo de lista vacia(sin productos)
-Usa las propiedades flex o grid para tener un layout adecuado donde se muestran los productos usando tallwind 


Creacion de Producto(/products/new)
-Formulario para crear nuevo prodcutos:
--Nombre del producto(requerido)
--Descripcion(requerida)
--Categoria(dropdown)
--Precio(numero)
--Stock(numero )
--Imagen URL

-Consumir endpoint POST para crear producto
-Depues de crear, redirigir al dashboard o actualizar lista 




Pagina de Detalle/Edicion(/products/:id)
-obtener detalles completos de productos por ID
-formulario pre-llenado con datos actuales
-consumir endpoint PUT/PATCH para actualizar


ELiminacion (/products/:id)
-consumir endpoint DELETE accionado por un boton referente a un/a producto



3. Manejo de errores Requerido
Manejo al menos 2 errores en fornted mostrando el feedback cprrespondiente:
Errores de red: servidor no disponible, timeout
404 No Found: recurso no existe 


Backend URL: https://cs2031-2026-1-pc2-techstore-production.up.railway.app/
Swagger: https://cs2031-2026-1-pc2-techstore-production.up.railway.app/swagger-ui/index.htm