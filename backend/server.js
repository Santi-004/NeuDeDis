const express = require('express'); 
const cors = require('cors');
const mysql = require('mysql2');

const app = express(); // Inicializa Express
const PORT = 3001; // Puerto de escucha

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MySQL
//pool: Conjunto de conexiones reutilizables.
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'neudedis',
});

// Probar conexión al iniciar
pool.getConnection((err, connection) => {// Conecta a MySQL
  if (err) {
    console.error('Error conectando a MySQL:', err); // Error al conectar a MySQL
  } else {
    console.log('Conectado a MySQL (neudedis)'); // Conectado a MySQL
    connection.release();
  }
});

// Ruta para obtener admins
app.get('/api/admins', (req, res) => { // Ruta para obtener admins
  const query = `SELECT ID_Admin, Nombre, Apellido, Correo FROM admin`;

  pool.query(query, (err, results) => { // Consulta a la base de datos
    if (err) { // Si hay error
      console.error('Error ejecutando consulta:', err); // Error en la consulta
      return res.status(500).json({ error: 'Error al obtener admins' }); // Error al obtener admins
    }
    res.json(results); // Devuelve los admins
  });
});

// Crear nuevo admin
app.post('/api/admins', (req, res) => { // Ruta para crear admin
  const { Nombre, Apellido, Correo, Contraseña } = req.body; // Obtiene los datos del admin

  if (!Nombre || !Apellido || !Correo || !Contraseña) { // Si faltan datos
    return res.status(400).json({ error: 'Faltan campos obligatorios' }); // Error al crear admin
  }

  const query = `INSERT INTO admin (Nombre, Apellido, Correo, Contraseña) VALUES (?, ?, ?, ?)`; // Consulta a la base de datos

  pool.query(query, [Nombre, Apellido, Correo, Contraseña], (err, result) => { // Consulta a la base de datos
    if (err) { // Si hay error
      console.error('Error creando admin:', err); // Error en la consulta
      return res.status(500).json({ error: 'Error al crear admin' }); // Error al crear admin
    }

    const newAdminId = result.insertId; // Obtiene el id del admin creado
    const selectQuery = `SELECT ID_Admin, Nombre, Apellido, Correo FROM admin WHERE ID_Admin = ?`; // Consulta a la base de datos

    pool.query(selectQuery, [newAdminId], (selectErr, rows) => { // Consulta a la base de datos
      if (selectErr) { // Si hay error
        console.error('Error obteniendo admin creado:', selectErr);
        return res.status(500).json({ error: 'Admin creado pero no se pudo recuperar' });
      }
      res.status(201).json(rows[0]);
    });
  });
});

// Actualizar admin existente
app.put('/api/admins/:id', (req, res) => {
  const { id } = req.params;
  // Aceptar tanto Contraseña como contrasena del body
  const { Nombre, Apellido, Correo, Contraseña, contrasena } = req.body;
  
  // Usar la contraseña que venga, sin importar cómo se llame en el body
  const password = Contraseña || contrasena;

  if (!Nombre || !Apellido || !Correo) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const fields = ['Nombre = ?', 'Apellido = ?', 'Correo = ?'];
  const values = [Nombre, Apellido, Correo];

  if (password && password.trim() !== '') { // Verificar si se proporcionó contraseña y no está vacía
    fields.push('Contraseña = ?'); // Nombre de la columna en la base de datos
    values.push(password);
  }

  values.push(id);

  const query = `
    UPDATE admin
    SET ${fields.join(', ')}
    WHERE ID_Admin = ?
  `;

  pool.query(query, values, (err) => {
    if (err) {
      console.error('Error actualizando admin:', err);
      return res.status(500).json({ error: 'Error al actualizar admin' }); 
    }

    const selectQuery = `SELECT ID_Admin, Nombre, Apellido, Correo FROM admin WHERE ID_Admin = ?`;

    pool.query(selectQuery, [id], (selectErr, rows) => {
      if (selectErr) {
        console.error('Error obteniendo admin actualizado:', selectErr);
        return res.status(500).json({ error: 'Admin actualizado pero no se pudo recuperar' });
      }
      res.json(rows[0]);
    });
  });
});

// Eliminar admin
app.delete('/api/admins/:id', (req, res) => {
  const { id } = req.params; // Obtiene el id del admin

  const query = 'DELETE FROM admin WHERE ID_Admin = ?'; // Consulta a la base de datos

  pool.query(query, [id], (err, result) => {
    if (err) { // Si hay error
      console.error('Error eliminando admin:', err); // Error en la consulta
      return res.status(500).json({ error: 'Error al eliminar admin' }); // Error al eliminar admin
    }

    if (result.affectedRows === 0) { // Si no hay admin
      return res.status(404).json({ error: 'Admin no encontrado' }); // Error al eliminar admin
    }

    res.json({ message: 'Admin eliminado correctamente' }); // Admin eliminado correctamente
  });
});

// Obtener publicaciones con subtítulos, imágenes y admin creador
app.get('/api/publicaciones', (req, res) => {
  const query = `
    SELECT 
      p.ID_Publicacion,
      p.Titulo,
      p.Fecha,
      p.Introduccion,
      p.Tipo,
      p.Portada,
      p.Descripcion_Portada,
      a.ID_Admin,
      a.Nombre AS AdminNombre,
      a.Apellido AS AdminApellido,
      s.ID_Subtitulo,
      s.Titulo AS SubtituloTitulo,
      s.Texto AS SubtituloTexto,
      i.ID_Imagen,
      i.Url AS ImagenUrl,
      i.ID_Subtitulo AS ImagenSubtituloId
    FROM publicacion p
      LEFT JOIN adminxpublicacion ap ON ap.ID_Publicacion = p.ID_Publicacion
      LEFT JOIN admin a ON a.ID_Admin = ap.ID_Admin
      LEFT JOIN subtitulo s ON s.ID_Publicacion = p.ID_Publicacion
      LEFT JOIN imagen i ON (i.ID_Publicacion = p.ID_Publicacion OR i.ID_Subtitulo = s.ID_Subtitulo)
    ORDER BY p.ID_Publicacion, s.ID_Subtitulo, i.ID_Imagen
  `;

  pool.query(query, (err, rows) => {
    if (err) {
      console.error('Error obteniendo publicaciones:', err);
      return res.status(500).json({ error: 'Error al obtener publicaciones' });
    }

    const publicacionesMap = new Map();

    rows.forEach((row) => {
      let pub = publicacionesMap.get(row.ID_Publicacion);
      if (!pub) {
        pub = {
          id: row.ID_Publicacion,
          titulo: row.Titulo,
          fecha: row.Fecha,
          introduccion: row.Introduccion,
          tipo: row.Tipo,
          portada: row.Portada,
          descripcionPortada: row.Descripcion_Portada,
          adminId: row.ID_Admin || null,
          adminNombreCompleto: row.AdminNombre
            ? `${row.AdminNombre} ${row.AdminApellido || ''}`.trim()
            : null,
          imagenes: [],
          subtitulos: [],
        };

        publicacionesMap.set(row.ID_Publicacion, pub);
      }

      // Imágenes generales (ligadas solo a la publicación)
      if (row.ID_Imagen && !row.ImagenSubtituloId && row.ImagenUrl) {
        if (!pub.imagenes.includes(row.ImagenUrl)) {
          pub.imagenes.push(row.ImagenUrl);
        }
      }

      // Subtítulos e imágenes de subtítulo
      if (row.ID_Subtitulo) {
        let sub = pub.subtitulos.find((s) => s.id === row.ID_Subtitulo);
        if (!sub) {
          sub = {
            id: row.ID_Subtitulo,
            titulo: row.SubtituloTitulo || '',
            texto: row.SubtituloTexto || '',
            imagenes: [],
          };
          pub.subtitulos.push(sub);
        }

        if (row.ID_Imagen && row.ImagenSubtituloId && row.ImagenUrl) {
          if (!sub.imagenes.includes(row.ImagenUrl)) {
            sub.imagenes.push(row.ImagenUrl);
          }
        }
      }
    });

    res.json(Array.from(publicacionesMap.values()));
  });
});

// Obtener una publicación específica por ID
app.get('/api/publicaciones/:id', (req, res) => {
  const { id } = req.params;

  // Validar que el ID sea un número
  if (isNaN(Number(id))) {
    return res.status(400).json({ error: 'ID de publicación inválido' });
  }

  const query = `
    SELECT 
      p.*,
      a.ID_Admin,
      a.Nombre AS AdminNombre,
      a.Apellido AS AdminApellido,
      s.ID_Subtitulo,
      s.Titulo AS SubtituloTitulo,
      s.Texto AS SubtituloTexto,
      i.ID_Imagen,
      i.Url AS ImagenUrl,
      i.Descripcion AS ImagenDescripcion,
      i.ID_Subtitulo AS ImagenSubtituloId
    FROM publicacion p
    LEFT JOIN adminxpublicacion ap ON ap.ID_Publicacion = p.ID_Publicacion
    LEFT JOIN admin a ON a.ID_Admin = ap.ID_Admin
    LEFT JOIN subtitulo s ON s.ID_Publicacion = p.ID_Publicacion
    LEFT JOIN imagen i ON (i.ID_Publicacion = p.ID_Publicacion OR i.ID_Subtitulo = s.ID_Subtitulo)
    WHERE p.ID_Publicacion = ?
    ORDER BY s.ID_Subtitulo, i.ID_Imagen
  `;

  pool.query(query, [id], (err, rows) => {
    if (err) {
      console.error('Error obteniendo publicación:', err);
      return res.status(500).json({ error: 'Error al obtener la publicación' });
    }

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }

    const publicacion = {
      id: rows[0].ID_Publicacion,
      titulo: rows[0].Titulo,
      fecha: rows[0].Fecha,
      introduccion: rows[0].Introduccion,
      tipo: rows[0].Tipo,
      portada: rows[0].Portada,
      descripcionPortada: rows[0].Descripcion_Portada,
      adminId: rows[0].ID_Admin || null,
      adminNombre: rows[0].AdminNombre ? 
        `${rows[0].AdminNombre} ${rows[0].AdminApellido || ''}`.trim() : 
        null,
      imagenes: [],
      subtitulos: [],
    };

    // Mapa para llevar registro de subtítulos ya procesados
    const subtitulosMap = new Map();

    rows.forEach((row) => {
      // Procesar imágenes generales (sin subtítulo)
      if (row.ID_Imagen && !row.ImagenSubtituloId) {
        // Verificar si la imagen ya fue agregada
        const imagenExiste = publicacion.imagenes.some(
          img => img.Url === row.ImagenUrl
        );
        
        if (!imagenExiste) {
          publicacion.imagenes.push({
            Url: row.ImagenUrl,
            Descripcion: row.ImagenDescripcion
          });
        }
      }

      // Procesar subtítulos
      if (row.ID_Subtitulo) {
        let subtitulo = subtitulosMap.get(row.ID_Subtitulo);
        
        if (!subtitulo) {
          subtitulo = {
            id: row.ID_Subtitulo,
            titulo: row.SubtituloTitulo || '',
            texto: row.SubtituloTexto || '',
            imagenes: []
          };
          subtitulosMap.set(row.ID_Subtitulo, subtitulo);
          publicacion.subtitulos.push(subtitulo);
        }

        // Procesar imágenes del subtítulo
        if (row.ID_Imagen && row.ImagenSubtituloId === row.ID_Subtitulo) {
          const imagenExiste = subtitulo.imagenes.some(
            img => img.Url === row.ImagenUrl
          );
          
          if (!imagenExiste) {
            subtitulo.imagenes.push({
              Url: row.ImagenUrl,
              Descripcion: row.ImagenDescripcion
            });
          }
        }
      }
    });

    res.json(publicacion);
  });
});

// Crear nueva publicación con subtítulos, imágenes y relación con admin
app.post('/api/publicaciones', (req, res) => {
  const { titulo, fecha, introduccion, tipo, portada, descripcionPortada, imagenes = [], subtitulos = [], adminId } = req.body;

  if (!titulo || !tipo) {
    return res.status(400).json({ error: 'Título y tipo son obligatorios' });
  }

  const insertPubQuery = `
    INSERT INTO publicacion (Titulo, Fecha, Introduccion, Tipo, Portada, Descripcion_Portada)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  pool.query(
    insertPubQuery,
    [titulo, fecha || null, introduccion || null, tipo, portada || null, descripcionPortada || null],
    (err, result) => {
      if (err) {
        console.error('Error creando publicación:', err);
        return res.status(500).json({ error: 'Error al crear publicación' });
      }

      const pubId = result.insertId;

      // Asociar publicación con admin (si se envió adminId)
      const asociarAdmin = (callback) => {
        if (!adminId) return callback();
        const insertAdminPub = 'INSERT INTO adminxpublicacion (ID_Admin, ID_Publicacion) VALUES (?, ?)';
        pool.query(insertAdminPub, [adminId, pubId], (adminErr) => {
          if (adminErr) {
            console.error('Error asociando publicación con admin:', adminErr);
            // No cortamos el flujo por esto, solo lo registramos
          }
          callback();
        });
      };

      // Insertar imágenes generales
      const imagenesLimpias = (imagenes || []).filter((img) => img && img.url && img.url.trim() !== '');
      const insertImagenQuery = 'INSERT INTO imagen (ID_Publicacion, ID_Subtitulo, Url, Descripcion) VALUES (?, NULL, ?, ?)';

      const insertarImagenesGenerales = (callback) => {
        if (imagenesLimpias.length === 0) return callback();

        let pendientes = imagenesLimpias.length;
        imagenesLimpias.forEach((img) => {
          pool.query(insertImagenQuery, [pubId, img.url, img.descripcion || ''], (imgErr) => {
            if (imgErr) {
              console.error('Error insertando imagen de publicación:', imgErr);
            }
            pendientes -= 1;
            if (pendientes === 0) callback();
          });
        });
      };

      // Insertar subtítulos e imágenes de subtítulo
      const insertarSubtitulos = (callback) => {
        if (!subtitulos || subtitulos.length === 0) return callback();

        const insertSubQuery = 'INSERT INTO subtitulo (ID_Publicacion, Titulo, Texto) VALUES (?, ?, ?)';
        const insertImgSubQuery = 'INSERT INTO imagen (ID_Publicacion, ID_Subtitulo, Url, Descripcion) VALUES (?, ?, ?, ?)';

        let idx = 0;

        const procesarSiguiente = () => {
          if (idx >= subtitulos.length) return callback();

          const sub = subtitulos[idx];
          idx += 1;

          pool.query(
            insertSubQuery,
            [pubId, sub.titulo || null, sub.texto || null],
            (subErr, subResult) => {
              if (subErr) {
                console.error('Error insertando subtítulo:', subErr);
                return procesarSiguiente();
              }

              const subId = subResult.insertId;
              const imagenesSub = (sub.imagenes || []).filter((img) => img && img.url && img.url.trim() !== '');

              if (imagenesSub.length === 0) return procesarSiguiente();

              let pendientesImg = imagenesSub.length;
              imagenesSub.forEach((img) => {
                pool.query(insertImgSubQuery, [pubId, subId, img.url, img.descripcion || ''], (imgErr) => {
                  if (imgErr) {
                    console.error('Error insertando imagen de subtítulo:', imgErr);
                  }
                  pendientesImg -= 1;
                  if (pendientesImg === 0) procesarSiguiente();
                });
              });
            }
          );
        };

        procesarSiguiente();
      };

      asociarAdmin(() => {
        insertarImagenesGenerales(() => {
          insertarSubtitulos(() => {
            res.status(201).json({ id: pubId });
          });
        });
      });
    }
  );
});

// Actualizar publicación existente
app.put('/api/publicaciones/:id', async (req, res) => {
  const { id } = req.params;
  const { 
    titulo, 
    fecha, 
    introduccion, 
    tipo, 
    portada, 
    descripcionPortada,
    imagenes = [],
    subtitulos = []
  } = req.body;

  // Iniciar una transacción
  const connection = await pool.promise().getConnection();
  
  try {
    await connection.beginTransaction();

    // 1. Actualizar la publicación principal
    const updatePublicacion = `
      UPDATE publicacion 
      SET Titulo = ?, Fecha = ?, Introduccion = ?, Tipo = ?, Portada = ?, Descripcion_Portada = ?
      WHERE ID_Publicacion = ?
    `;
    
    await connection.query(
      updatePublicacion,
      [titulo, fecha, introduccion, tipo, portada, descripcionPortada, id]
    );

    // 2. Eliminar imágenes existentes
    await connection.query(
      'DELETE FROM imagen WHERE ID_Publicacion = ?',
      [id]
    );

    // 3. Insertar nuevas imágenes generales
    if (imagenes && imagenes.length > 0) {
      for (const img of imagenes) {
        if (img.url && img.url.trim() !== '') {
          await connection.query(
            'INSERT INTO imagen (URL, Descripcion, ID_Publicacion, ID_Subtitulo) VALUES (?, ?, ?, NULL)',
            [img.url, img.descripcion || '', id]
          );
        }
      }
    }

    // 4. Eliminar subtítulos existentes
    await connection.query(
      'DELETE FROM subtitulo WHERE ID_Publicacion = ?',
      [id]
    );

    // 5. Insertar nuevos subtítulos e imágenes de subtítulos
    if (subtitulos && subtitulos.length > 0) {
      for (const sub of subtitulos) {
        if (sub.titulo || sub.texto) { // Solo insertar si tiene título o texto
          const [subResult] = await connection.query(
            'INSERT INTO subtitulo (Titulo, Texto, ID_Publicacion) VALUES (?, ?, ?)',
            [sub.titulo || '', sub.texto || '', id]
          );

          const subId = subResult.insertId;

          // Insertar imágenes del subtítulo
          if (sub.imagenes && sub.imagenes.length > 0) {
            for (const img of sub.imagenes) {
              if (img.url && img.url.trim() !== '') {
                await connection.query(
                  'INSERT INTO imagen (URL, Descripcion, ID_Publicacion, ID_Subtitulo) VALUES (?, ?, ?, ?)',
                  [img.url, img.descripcion || '', id, subId]
                );
              }
            }
          }
        }
      }
    }

    // Confirmar la transacción
    await connection.commit();
    connection.release();

    // Obtener la publicación actualizada para devolverla
    const [publicacion] = await pool.promise().query(
      'SELECT * FROM publicacion WHERE ID_Publicacion = ?',
      [id]
    );

    res.json({
      ...publicacion[0],
      mensaje: 'Publicación actualizada exitosamente'
    });

  } catch (error) {
    // Si hay algún error, hacer rollback
    if (connection) {
      await connection.rollback();
      connection.release();
    }
    
    console.error('Error en la transacción:', error);
    res.status(500).json({ 
      error: 'Error al actualizar la publicación',
      detalle: error.message 
    });
  }
});

// Eliminar publicación (y datos relacionados)
app.delete('/api/publicaciones/:id', (req, res) => {
  const { id } = req.params;

  // Borrar imágenes y subtítulos relacionados, luego la publicación
  const deleteImagenes = 'DELETE FROM imagen WHERE ID_Publicacion = ?';
  const deleteSubtitulos = 'DELETE FROM subtitulo WHERE ID_Publicacion = ?';
  const deletePublicacion = 'DELETE FROM publicacion WHERE ID_Publicacion = ?';

  pool.query(deleteImagenes, [id], (imgErr) => {
    if (imgErr) {
      console.error('Error eliminando imágenes de publicación:', imgErr);
      return res.status(500).json({ error: 'Error al eliminar publicación' });
    }

    pool.query(deleteSubtitulos, [id], (subErr) => {
      if (subErr) {
        console.error('Error eliminando subtítulos de publicación:', subErr);
        return res.status(500).json({ error: 'Error al eliminar publicación' });
      }

      pool.query(deletePublicacion, [id], (pubErr, result) => {
        if (pubErr) {
          console.error('Error eliminando publicación:', pubErr);
          return res.status(500).json({ error: 'Error al eliminar publicación' });
        }

        if (result.affectedRows === 0) {
          return res.status(404).json({ error: 'Publicación no encontrada' });
        }

        res.json({ message: 'Publicación eliminada correctamente' });
      });
    });
  });
});

// Login de admin
app.post('/api/login', (req, res) => {
  const { Correo, Contraseña } = req.body;

  if (!Correo || !Contraseña) {
    return res.status(400).json({ error: 'Correo y Contraseña son obligatorios' });
  }

  const query = 'SELECT ID_Admin, Nombre, Apellido, Correo FROM admin WHERE Correo = ? AND Contraseña = ?';

  pool.query(query, [Correo, Contraseña], (err, rows) => {
    if (err) {
      console.error('Error en login:', err);
      return res.status(500).json({ error: 'Error al iniciar sesión' });
    }

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Aquí podrías generar un token. Por ahora solo devolvemos los datos básicos.
    res.json({ admin: rows[0] });
  });
});

// Obtener todos los comentarios
app.get('/api/comentarios', (req, res) => {
  const query = 'SELECT * FROM comentario ORDER BY Fecha DESC';
  
  pool.query(query, (err, results) => {
    if (err) {
      console.error('Error al obtener los comentarios:', err);
      return res.status(500).json({ error: 'Error al cargar los comentarios' });
    }
    res.json(results);
  });
});

// Enviar Comentario
app.post('/api/comentarios', (req, res) => {
  const { nombre, apellido, correo, contenido, fecha } = req.body;

  if (!nombre || !apellido || !correo || !contenido) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const query = `
    INSERT INTO comentario (Nombre, Apellido, Correo, Contenido, Fecha)
    VALUES (?, ?, ?, ?, ?)
  `;

  pool.query(
    query,
    [nombre, apellido, correo, contenido, fecha || new Date().toISOString().split('T')[0]],
    (err, result) => {
      if (err) {
        console.error('Error al guardar el comentario:', err);
        return res.status(500).json({ error: 'Error al guardar el comentario' });
      }
      res.status(201).json({ message: 'Comentario guardado exitosamente' });
    }
  );
});

// Eliminar un comentario
app.delete('/api/comentarios/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM comentario WHERE ID_Comentario = ?';
  
  pool.query(query, [id], (err, result) => {
    if (err) {
      console.error('Error al eliminar el comentario:', err);
      return res.status(500).json({ error: 'Error al eliminar el comentario' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Comentario no encontrado' });
    }
    
    res.json({ message: 'Comentario eliminado correctamente' });
  });
});

app.listen(PORT, () => { // Escucha el puerto
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`); // Mensaje de confirmación
});