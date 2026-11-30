(function () {
  var CART_KEY = "motomoto_cart_v1";
  var ORDERS_KEY = "motomoto_orders_v1";
  var FREE_SHIPPING_LIMIT = 2500;
  var SHIPPING_COST = 99;

  function parsePrice(val) {
    if (typeof val === "number") return val;
    if (!val) return 0;
    var cleaned = String(val)
      .replace(/[^\d.,]/g, "")
      .replace(/\./g, "")
      .replace(",", ".");
    var num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }

  function formatPrice(num) {
    return Math.round(num).toLocaleString("tr-TR") + " TL";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  function updateCartBadge() {
    var cart = getCart();
    var totalQty = cart.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
    var badges = document.querySelectorAll(".mm-cart-count");
    badges.forEach(function (el) {
      el.textContent = totalQty;
    });
  }

  function showToast(productName) {
    var existing = document.getElementById("mm-cart-toast");
    if (existing) existing.remove();

    var toast = document.createElement("div");
    toast.id = "mm-cart-toast";
    toast.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
      '<span><i class="fa fa-check-circle" style="color:#2ecc71;margin-right:6px;"></i><strong>' +
      escapeHtml(productName) +
      "</strong> sepete eklendi.</span>" +
      '<button type="button" onclick="motomotoOpenCart()" style="background:#E84D1C;border:none;color:#fff;padding:4px 10px;border-radius:3px;font-size:12px;cursor:pointer;white-space:nowrap;">Sepete Git</button>' +
      "</div>";
    toast.style.cssText =
      "position:fixed;bottom:24px;right:24px;z-index:99999;background:#272626;color:#fff;padding:12px 16px;border-radius:4px;box-shadow:0 6px 20px rgba(0,0,0,0.3);font-size:13px;border-left:4px solid #E84D1C;max-width:360px;";
    document.body.appendChild(toast);

    setTimeout(function () {
      if (toast && toast.parentNode) toast.remove();
    }, 3200);
  }

  window.motomotoAddToCart = function (product) {
    if (!product || !product.name) return;
    var cart = getCart();
    var qtyToAdd = parseInt(product.qty, 10) || 1;
    var id = String(
      product.id || product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    );
    var existing = cart.find(function (item) {
      return item.id === id;
    });

    if (existing) {
      existing.qty += qtyToAdd;
    } else {
      cart.push({
        id: id,
        name: product.name,
        price: parsePrice(product.price),
        image: product.image || "",
        qty: qtyToAdd,
      });
    }

    saveCart(cart);
    showToast(product.name);
  };

  window.motomotoChangeQty = function (id, delta) {
    var cart = getCart();
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id) {
        cart[i].qty += delta;
        if (cart[i].qty <= 0) {
          cart.splice(i, 1);
        }
        break;
      }
    }
    saveCart(cart);
    renderCartModal();
  };

  window.motomotoRemoveItem = function (id) {
    var cart = getCart().filter(function (item) {
      return item.id !== id;
    });
    saveCart(cart);
    renderCartModal();
  };

  window.motomotoClearCart = function () {
    saveCart([]);
    renderCartModal();
  };

  window.motomotoShowCheckoutForm = function () {
    var cart = getCart();
    if (!cart.length) return;

    var subtotal = cart.reduce(function (s, item) {
      return s + item.price * item.qty;
    }, 0);
    var shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;
    var grandTotal = subtotal + shipping;

    var body = document.getElementById("mm-cart-modal-body");
    var footer = document.getElementById("mm-cart-modal-footer");
    if (!body || !footer) return;

    body.innerHTML =
      '<div style="background:#f8f9fa;border:1px solid #e5e5e5;border-left:4px solid #E84D1C;padding:10px 14px;border-radius:3px;margin-bottom:15px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
      '<span style="font-size:13px;color:#333;"><i class="fa fa-shopping-bag" style="color:#E84D1C;margin-right:6px;"></i><strong>' +
      cart.length +
      "</strong> kalem ürün (" +
      (shipping === 0 ? "Ücretsiz Kargo" : "Kargo Dahil") +
      ")</span>" +
      '<span style="font-size:16px;font-weight:700;color:#E84D1C;">Ödenecek Tutar: ' +
      formatPrice(grandTotal) +
      "</span>" +
      "</div>" +
      '<div id="mm-checkout-error" style="display:none;background:#fdecea;border:1px solid #f5c6cb;color:#a94442;padding:9px 12px;border-radius:3px;margin-bottom:12px;font-size:13px;"></div>' +
      '<div class="row">' +
      '<div class="col-sm-6"><div class="form-group">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Ad Soyad <span style="color:#E84D1C;">*</span></label>' +
      '<input type="text" id="mm-ship-name" class="form-control" placeholder="Örn: Berat Çay">' +
      "</div></div>" +
      '<div class="col-sm-6"><div class="form-group">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Telefon Numarası <span style="color:#E84D1C;">*</span></label>' +
      '<input type="tel" id="mm-ship-phone" class="form-control" placeholder="05XX XXX XX XX">' +
      "</div></div>" +
      "</div>" +
      '<div class="row">' +
      '<div class="col-sm-6"><div class="form-group">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">İl / İlçe <span style="color:#E84D1C;">*</span></label>' +
      '<input type="text" id="mm-ship-city" class="form-control" placeholder="Örn: İzmit / Kocaeli">' +
      "</div></div>" +
      '<div class="col-sm-6"><div class="form-group">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Ödeme Yöntemi <span style="color:#E84D1C;">*</span></label>' +
      '<select id="mm-ship-payment" class="form-control">' +
      '<option value="Kredi / Banka Kartı">Kredi / Banka Kartı (3D Secure)</option>' +
      '<option value="Havale / EFT">Havale / EFT</option>' +
      '<option value="Kapıda Ödeme">Kapıda Nakit / Kart ile Ödeme</option>' +
      "</select>" +
      "</div></div>" +
      "</div>" +
      '<div class="form-group">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Açık Teslimat Adresi <span style="color:#E84D1C;">*</span></label>' +
      '<textarea id="mm-ship-address" class="form-control" rows="2" placeholder="Mahalle, cadde/sokak, bina ve daire numarası..."></textarea>' +
      "</div>" +
      '<div class="form-group" style="margin-bottom:0;">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Sipariş / Kargo Notu (İsteğe Bağlı)</label>' +
      '<input type="text" id="mm-ship-note" class="form-control" placeholder="Örn: Kask bedeni M, teslimattan önce aranmak istiyorum">' +
      "</div>";

    footer.innerHTML =
      '<button type="button" class="btn btn-default pull-left" onclick="motomotoBackToCart()"><i class="fa fa-arrow-left"></i> Sepete Dön</button>' +
      '<button type="button" class="btn btn-default" onclick="motomotoCloseCart()">İptal</button> ' +
      '<button type="button" class="btn" style="background:#27ae60;color:#fff;font-weight:700;" onclick="motomotoSubmitOrder()"><i class="fa fa-check"></i> Siparişi Onayla</button>';
  };

  window.motomotoBackToCart = function () {
    renderCartModal();
  };

  window.motomotoSubmitOrder = function () {
    var name = (document.getElementById("mm-ship-name").value || "").trim();
    var phone = (document.getElementById("mm-ship-phone").value || "").trim();
    var city = (document.getElementById("mm-ship-city").value || "").trim();
    var address = (document.getElementById("mm-ship-address").value || "").trim();
    var payment = (document.getElementById("mm-ship-payment").value || "").trim();
    var note = (document.getElementById("mm-ship-note").value || "").trim();
    var errBox = document.getElementById("mm-checkout-error");

    if (!name || !phone || !city || !address) {
      if (errBox) {
        errBox.style.display = "block";
        errBox.innerHTML =
          '<i class="fa fa-exclamation-triangle"></i> Lütfen <strong>Ad Soyad, Telefon, İl/İlçe ve