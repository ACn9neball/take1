document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. Interactive Store Map (Leaflet)
  // -- Title: Leaflet Interactive Map & Markers
  // -- Source: https://leafletjs.com/examples/quick-start/
  // -- Adapted for use in this project to display Durban store locations and fit map bounds around all pins.
  // =========================================================================
  const mapElement = document.getElementById("map");
  if (mapElement && typeof window.L !== "undefined") {
    // Storefront and hub coordinates around Durban: [Label, Latitude, Longitude]
    const places = [
      ["Florida Road Flagship, Durban", -29.8325, 31.0156],
      ["Umhlanga Pop-Up Studio", -29.7266, 31.0847],
      ["Durban North Dispatch Hub", -29.7968, 31.0261],
    ];

    // Initialize map centered on Durban and attach base map tiles
    const map = window.L.map("map").setView([-29.78, 31.02], 11);
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // Drop a pin and popup label for each location
    places.forEach(([name, lat, lng]) => {
      window.L.marker([lat, lng])
        .addTo(map)
        .bindPopup("<strong>" + name + "</strong>");
    });

    // Frame all markers in view with breathing room around the edges
    map.fitBounds(
      places.map(([_, lat, lng]) => [lat, lng]),
      { padding: [30, 30] },
    );
  }

  // =========================================================================
  // 2. Product Catalog Data
  // -- Title: JavaScript Array of Objects for Catalog State
  // -- Source: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
  // -- Adapted for use in this project to store 031 Thread & Sole sneakers, apparel, and accessories.
  // =========================================================================
  const PRODUCTS = [
    {
      name: "031 Retro Low 'Durban Dusk'",
      category: "sneakers",
      price: 2499,
      image: "_images/retro-low-sneaker.jpeg",
      alt: "031 Retro Low Sneaker",
      description:
        "Tumbled leather upper with suede overlays and vintage cream midsole. UK 6–11 in stock.",
    },
    {
      name: "Mesh Tech Runner V2",
      category: "sneakers",
      price: 2199,
      image: "_images/mesh-runner.jpeg",
      alt: "Mesh Tech Runner V2",
      description:
        "Breathable metallic-accented runner built for all-day street comfort.",
    },
    {
      name: "High-Top Court OG",
      category: "sneakers",
      price: 2899,
      image: "_images/hightop-court.jpeg",
      alt: "High-Top Court OG",
      description:
        "Classic padded ankle collar silhouette with extra tonal lace set included.",
    },
    {
      name: "480gsm Boxy Pullover Hoodie",
      category: "apparel",
      price: 1150,
      image: "_images/boxy-hoodie.jpeg",
      alt: "480gsm Boxy Pullover Hoodie",
      description:
        "Drop-shoulder French terry fleece in washed charcoal with puff-print chest crest.",
    },
    {
      name: "Ripstop Parachute Cargo Pants",
      category: "apparel",
      price: 1299,
      image: "_images/cargo-pants.jpeg",
      alt: "Ripstop Parachute Cargo Pants",
      description:
        "Articulated knees, adjustable ankle toggles, and 6-pocket utility storage.",
    },
    {
      name: "280gsm Heavyweight Graphic Tee",
      category: "apparel",
      price: 550,
      image: "_images/graphic-tee.jpeg",
      alt: "280gsm Heavyweight Graphic Tee",
      description:
        "Combed cotton boxy tee featuring back screen-printed Durban coordinates.",
    },
    {
      name: "6-Panel Washed Twill Cap",
      category: "accessories",
      price: 380,
      image: "_images/twill-cap.jpeg",
      alt: "6-Panel Washed Twill Cap",
      description:
        "Unstructured pigment-dyed cotton cap with embroidered 031 emblem and metal clasp.",
    },
    {
      name: "Cordura Tactical Crossbody Bag",
      category: "accessories",
      price: 650,
      image: "_images/crossbody-bag.jpeg",
      alt: "Cordura Tactical Crossbody Bag",
      description:
        "Water-resistant everyday sling with YKK zippers and quick-release buckle.",
    },
    {
      name: "Ribbed Crew Sock 3-Pack",
      category: "accessories",
      price: 260,
      image: "_images/crew-socks.jpeg",
      alt: "Ribbed Crew Sock 3-Pack",
      description:
        "Cushioned cotton-blend athletic crew socks with jacquard ankle branding.",
    },
  ];

  // =========================================================================
  // 3. Catalog Filtering, Sorting & Rendering
  // -- Title: Dynamic DOM Filtering, Sorting & Locale Currency Formatting
  // -- Source: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString
  // -- Adapted for use in this project to filter, sort, format ZAR prices, and render product cards.
  // =========================================================================
  const productGrid = document.getElementById("products-grid");
  const toolbarSearch = document.getElementById("search");
  const toolbarCategory = document.getElementById("category");
  const toolbarSort = document.getElementById("sort");

  if (productGrid && toolbarSearch && toolbarCategory && toolbarSort) {
    // Populate filter and sort dropdowns dynamically
    const categoryOptions = [
      { value: "all", label: "All categories" },
      { value: "sneakers", label: "Sneakers" },
      { value: "apparel", label: "Apparel" },
      { value: "accessories", label: "Accessories" },
    ];

    const sortOptions = [
      { value: "name", label: "Name (A-Z)" },
      { value: "price-low", label: "Price: low to high" },
      { value: "price-high", label: "Price: high to low" },
    ];

    toolbarCategory.innerHTML = categoryOptions
      .map(
        (option) => `<option value="${option.value}">${option.label}</option>`,
      )
      .join("");
    toolbarSort.innerHTML = sortOptions
      .map(
        (option) => `<option value="${option.value}">${option.label}</option>`,
      )
      .join("");

    // Format numeric amounts in South African Rand (ZAR)
    const formatPrice = (value) => {
      const number = Number(value);
      return Number.isInteger(number)
        ? "R" + number.toLocaleString("en-ZA")
        : "R" + value.toLocaleString("en-ZA");
    };

    // Filter, sort, and rebuild product cards from current toolbar controls
    const renderProducts = () => {
      const query = toolbarSearch.value.trim().toLowerCase();
      const category = toolbarCategory.value;
      const sort = toolbarSort.value;

      const filteredProducts = PRODUCTS.filter((product) => {
        const matchesCategory =
          category === "all" || product.category === category;
        const haystack =
          `${product.name} ${product.description} ${product.category}`.toLowerCase();
        const matchesQuery = !query || haystack.includes(query);
        return matchesCategory && matchesQuery;
      });

      filteredProducts.sort((a, b) => {
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        return a.name.localeCompare(b.name);
      });

      // Clear previous cards before rendering matches
      productGrid.replaceChildren();

      filteredProducts.forEach((product) => {
        const article = document.createElement("article");
        article.className = "product-card";
        article.innerHTML = `
          <img class="product-img" src="${product.image}" alt="${product.alt}">
          <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-footer">
              <span class="price">${formatPrice(product.price)}</span>
            </div>
          </div>
        `;
        productGrid.appendChild(article);
      });

      // Reset and display empty-state message when no products match
      const noResults = document.querySelector(".empty-results");
      if (noResults) noResults.remove();

      if (!filteredProducts.length) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-results";
        emptyMessage.textContent = "No items match your search.";
        productGrid.appendChild(emptyMessage);
      }
    };

    // Re-render whenever search text, category filter, or sort order changes
    toolbarSearch.addEventListener("input", renderProducts);
    toolbarCategory.addEventListener("change", renderProducts);
    toolbarSort.addEventListener("change", renderProducts);
    renderProducts();
  }

  // =========================================================================
  // 4. Image Lightbox Modal
  // -- Title: Event Delegation & Keyboard Escape Lightbox Modal
  // -- Source: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
  // -- Adapted for use in this project to open, close, and keyboard-dismiss enlarged product images.
  // =========================================================================
  // Build modal overlay once and attach to <body>; use event delegation so
  // dynamically rendered/filtered product images remain clickable
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("aria-hidden", "true");

  const lightboxContent = document.createElement("div");
  lightboxContent.className = "lightbox-content";

  const lightboxImage = document.createElement("img");
  lightboxImage.alt = "Expanded product view";

  const closeButton = document.createElement("button");
  closeButton.className = "lightbox-close";
  closeButton.type = "button";
  closeButton.textContent = "×";
  closeButton.setAttribute("aria-label", "Close lightbox");

  lightboxContent.appendChild(closeButton);
  lightboxContent.appendChild(lightboxImage);
  lightbox.appendChild(lightboxContent);
  document.body.appendChild(lightbox);

  const openLightbox = (src, alt) => {
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
  };

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (
      target instanceof HTMLImageElement &&
      target.classList.contains("product-img")
    ) {
      openLightbox(target.src, target.alt);
    }
  });

  // Close via close button, backdrop click, or Escape key
  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  // =========================================================================
  // 5. Mobile Navigation Toggle
  // -- Title: Responsive Navigation Drawer & Icon Class Toggle
  // -- Source: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
  // -- Adapted for use in this project to toggle the mobile menu drawer and swap FontAwesome icons.
  // =========================================================================
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    // Toggle mobile drawer and swap FontAwesome hamburger/close icon
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const icon = hamburger.querySelector("i");
      if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  // Collapse mobile drawer automatically after selecting a navigation link
  if (navLinks) {
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navLinks.classList.contains("active")) {
          navLinks.classList.remove("active");
          const icon = hamburger.querySelector("i");
          if (icon) {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
          }
        }
      });
    });
  }
});
