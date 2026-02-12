fetch('http://localhost:3000/productos')
  .then(res => res.json())
  .then(data => {
    const contenedor = document.getElementById('productos');

    data.forEach(producto => {
      const card = document.createElement('div');
      card.classList.add('card');

      card.innerHTML = `
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <button>Comprar</button>
      `;

      contenedor.appendChild(card);
    });
  })
  .catch(error => console.log(error));