(function () {
  if(!document.getElementById("mm-card-title-fix")){var cst=document.createElement("style");cst.id="mm-card-title-fix";cst.textContent=".product-item h3{height:48px!important;line-height:22px!important;padding-bottom:0!important;margin-bottom:8px!important;overflow:hidden!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important}.product-item .pi-img-wrapper img{height:210px!important;width:100%!important;object-fit:contain!important;background:#fff!important}";(document.head||document.documentElement).appendChild(cst);}
  if(!document.getElementById("mm-preheader-fix")){var st=document.createElement("style");st.id="mm-preheader-fix";st.textContent="@media(min-width:992px){.pre-header .row::before,.pre-header .row::after{display:none!important}.pre-header .row{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:nowrap!important}.pre-header .additional-shop-info,.pre-header .additional-nav{width:auto!important;float:none!important;flex:0 0 auto!important;white-space:nowrap!important}.pre-header .additional-shop-info ul,.pre-header .additional-nav ul{float:none!important;margin:0!important;display:flex!important;align-items:center!important;flex-wrap:nowrap!important}.pre-header .additional-shop-info li,.pre-header .additional-nav li{float:none!important;white-space:nowrap!important;font-size:12px!important;padding-right:9px!important;margin-right:9px!important}.pre-header .additional-shop-info li:last-child,.pre-header .additional-nav li:last-child{padding-right:0!important;margin-right:0!important}}@media(min-width:992px) and (max-width:1199px){.pre-header .additional-shop-info li,.pre-header .additional-nav li{font-size:11px!important;padding-right:6px!important;margin-right:6px!important}}";(document.head||document.documentElement).appendChild(st);}
  var CART_KEY = "motomoto_cart_v1";
  var ORDERS_KEY = "motomoto_orders_v1";
  var FAVS_KEY = "motomoto_favs_v1";
  var COUPON_KEY = "motomoto_coupon_v1";
  var FREE_SHIPPING_LIMIT = 2500;
  var SHIPPING_COST = 99;

  var COUPONS = {
    MOTO10: { type: "percent", value: 10, label: "%10 Motosikletçi İndirimi" },
    SURUS500: { type: "fixed", value: 500, label: "500 TL Sürüş İndirimi" },
    KOU2026: { type: "percent", value: 15, label: "%15 KOÜ Özel İndirimi" }
  };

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

  function seedDefaultOrders() {
    if (localStorage.getItem(ORDERS_KEY) !== null) return;
    var samples = [
      {
        orderCode: "MM-2026-4819",
        customer: "Ahmet Yılmaz",
        phone: "0532 410 22 18",
        city: "İzmit / Kocaeli",
        address: "Yahya Kaptan Mah. Şehit Ergün Köncü Sok. No:14 D:5",
        payment: "Kredi / Banka Kartı (**** **** **** 4512)",
        note: "Teslimattan önce aranmak istiyorum.",
        status: "Kargoya Verildi",
        coupon: "MOTO10",
        discount: 2450,
        total: 22050,
        items: [
          { id: "shoei-nxr2", name: "SHOEI NXR2 Kapalı Kask - Mat Siyah (Beden: L)", price: 24500, qty: 1 }
        ],
        date: "29.11.2026 14:25"
      },
      {
        orderCode: "MM-2026-3104",
        customer: "Zeynep Kaya",
        phone: "0544 892 77 03",
        city: "Kadıköy / İstanbul",
        address: "Caferağa Mah. Moda Cad. No:68/3",
        payment: "Havale / EFT",
        note: "",
        status: "Hazırlanıyor",
        coupon: "",
        discount: 0,
        total: 14800,
        items: [
          { id: "alpinestars-andes", name: "ALPINESTARS Andes v3 Drystar Touring Mont (Beden: M)", price: 14800, qty: 1 }
        ],
        date: "30.11.2026 11:10"
      }
    ];
    localStorage.setItem(ORDERS_KEY, JSON.stringify(samples));
  }

  function getOrders() {
    seedDefaultOrders();
    try {
      return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveOrders(orders) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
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
    updateBadges();
  }

  function getFavs() {
    try {
      return JSON.parse(localStorage.getItem(FAVS_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveFavs(favs) {
    localStorage.setItem(FAVS_KEY, JSON.stringify(favs));
    updateBadges();
    syncFavoriteIcons();
  }

  function getActiveCoupon() {
    var code = (localStorage.getItem(COUPON_KEY) || "").trim().toUpperCase();
    return COUPONS[code] ? { code: code, data: COUPONS[code] } : null;
  }

  function calculateTotals(cart) {
    var subtotal = cart.reduce(function (s, item) {
      return s + item.price * item.qty;
    }, 0);
    var active = getActiveCoupon();
    var discount = 0;
    if (active && subtotal > 0) {
      if (active.data.type === "percent") {
        discount = Math.round((subtotal * active.data.value) / 100);
      } else {
        discount = Math.min(subtotal, active.data.value);
      }
    }
    var discountedSubtotal = Math.max(0, subtotal - discount);
    var remaining = Math.max(0, FREE_SHIPPING_LIMIT - subtotal);
    var shipping = subtotal === 0 || remaining === 0 ? 0 : SHIPPING_COST;
    var grandTotal = discountedSubtotal + shipping;

    return {
      subtotal: subtotal,
      discount: discount,
      couponCode: active ? active.code : "",
      couponLabel: active ? active.data.label : "",
      remaining: remaining,
      shipping: shipping,
      grandTotal: grandTotal
    };
  }

  function updateBadges() {
    var cart = getCart();
    var totalQty = cart.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
    document.querySelectorAll(".mm-cart-count").forEach(function (el) {
      el.textContent = totalQty;
    });

    var favs = getFavs();
    document.querySelectorAll(".mm-fav-count").forEach(function (el) {
      el.textContent = favs.length;
    });
  }

  function showToast(message, actionText, actionFnName) {
    var existing = document.getElementById("mm-cart-toast");
    if (existing) existing.remove();

    var actionBtn =
      actionText && actionFnName
        ? '<button type="button" onclick="' +
          actionFnName +
          '()" style="background:#E84D1C;border:none;color:#fff;padding:4px 10px;border-radius:3px;font-size:12px;cursor:pointer;white-space:nowrap;">' +
          escapeHtml(actionText) +
          "</button>"
        : "";

    var toast = document.createElement("div");
    toast.id = "mm-cart-toast";
    toast.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
      '<span><i class="fa fa-check-circle" style="color:#2ecc71;margin-right:6px;"></i>' +
      message +
      "</span>" +
      actionBtn +
      "</div>";
    toast.style.cssText =
      "position:fixed;bottom:24px;right:24px;z-index:99999;background:#272626;color:#fff;padding:12px 16px;border-radius:4px;box-shadow:0 6px 20px rgba(0,0,0,0.3);font-size:13px;border-left:4px solid #E84D1C;max-width:380px;";
    document.body.appendChild(toast);

    setTimeout(function () {
  if(!document.getElementById("mm-card-title-fix")){var cst=document.createElement("style");cst.id="mm-card-title-fix";cst.textContent=".product-item h3{height:48px!important;line-height:22px!important;padding-bottom:0!important;margin-bottom:8px!important;overflow:hidden!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important}.product-item .pi-img-wrapper img{height:210px!important;width:100%!important;object-fit:contain!important;background:#fff!important}";(document.head||document.documentElement).appendChild(cst);}
  if(!document.getElementById("mm-preheader-fix")){var st=document.createElement("style");st.id="mm-preheader-fix";st.textContent="@media(min-width:992px){.pre-header .row::before,.pre-header .row::after{display:none!important}.pre-header .row{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:nowrap!important}.pre-header .additional-shop-info,.pre-header .additional-nav{width:auto!important;float:none!important;flex:0 0 auto!important;white-space:nowrap!important}.pre-header .additional-shop-info ul,.pre-header .additional-nav ul{float:none!important;margin:0!important;display:flex!important;align-items:center!important;flex-wrap:nowrap!important}.pre-header .additional-shop-info li,.pre-header .additional-nav li{float:none!important;white-space:nowrap!important;font-size:12px!important;padding-right:9px!important;margin-right:9px!important}.pre-header .additional-shop-info li:last-child,.pre-header .additional-nav li:last-child{padding-right:0!important;margin-right:0!important}}@media(min-width:992px) and (max-width:1199px){.pre-header .additional-shop-info li,.pre-header .additional-nav li{font-size:11px!important;padding-right:6px!important;margin-right:6px!important}}";(document.head||document.documentElement).appendChild(st);}
      if (toast && toast.parentNode) toast.remove();
    }, 3200);
  }

  function openModalById(id) {
    var modalEl = document.getElementById(id);
    if (!modalEl) return;
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
      window.jQuery("#" + id).modal("show");
    } else {
      modalEl.style.display = "block";
      modalEl.classList.add("in");
    }
  }

  function closeModalById(id) {
    var modalEl = document.getElementById(id);
    if (!modalEl) return;
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
      window.jQuery("#" + id).modal("hide");
    } else {
      modalEl.style.display = "none";
      modalEl.classList.remove("in");
    }
  }

  /* ==================== SEPET & KUPON & ÖDEME ==================== */

  window.motomotoAddToCart = function (product) {
    if (!product || !product.name) return;
    var cart = getCart();
    var qtyToAdd = parseInt(product.qty, 10) || 1;
    var rawId = product.id || product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    var id = String(rawId).replace(/[^a-zA-Z0-9_-]/g, "");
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
        qty: qtyToAdd
      });
    }

    saveCart(cart);
    showToast("<strong>" + escapeHtml(product.name) + "</strong> sepete eklendi.", "Sepete Git", "motomotoOpenCart");
  };

  window.motomotoChangeQty = function (id, delta) {
    var cart = getCart();
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id) {
        cart[i].qty += delta;
        if (cart[i].qty <= 0) cart.splice(i, 1);
        break;
      }
    }
    saveCart(cart);
    renderCartModal();
  };

  window.motomotoRemoveItem = function (id) {
    saveCart(getCart().filter(function (item) { return item.id !== id; }));
    renderCartModal();
  };

  window.motomotoClearCart = function () {
    saveCart([]);
    localStorage.removeItem(COUPON_KEY);
    renderCartModal();
  };

  window.motomotoApplyCoupon = function () {
    var input = document.getElementById("mm-coupon-input");
    var msgEl = document.getElementById("mm-coupon-msg");
    if (!input) return;
    var code = input.value.trim().toUpperCase();
    if (!COUPONS[code]) {
      if (msgEl) {
        msgEl.style.display = "block";
        msgEl.style.color = "#c0392b";
        msgEl.innerHTML = '<i class="fa fa-times-circle"></i> Geçersiz kupon kodu. (Deneme: <strong>MOTO10</strong>, <strong>SURUS500</strong>, <strong>KOU2026</strong>)';
      }
      return;
    }
    localStorage.setItem(COUPON_KEY, code);
    renderCartModal();
  };

  window.motomotoRemoveCoupon = function () {
    localStorage.removeItem(COUPON_KEY);
    renderCartModal();
  };

  window.motomotoTogglePaymentFields = function () {
    var paySelect = document.getElementById("mm-ship-payment");
    var cardBox = document.getElementById("mm-card-box");
    var ibanBox = document.getElementById("mm-iban-box");
    if (!paySelect || !cardBox || !ibanBox) return;

    var val = paySelect.value;
    cardBox.style.display = val === "Kredi / Banka Kartı" ? "block" : "none";
    ibanBox.style.display = val === "Havale / EFT" ? "block" : "none";
  };

  window.motomotoFormatCardNumber = function (input) {
    var digits = input.value.replace(/\D/g, "").slice(0, 16);
    var parts = digits.match(/.{1,4}/g);
    input.value = parts ? parts.join(" ") : "";
  };

  window.motomotoFormatExpiry = function (input) {
    var digits = input.value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      input.value = digits.slice(0, 2) + "/" + digits.slice(2);
    } else {
      input.value = digits;
    }
  };

  window.motomotoShowCheckoutForm = function () {
    var cart = getCart();
    if (!cart.length) return;
    var totals = calculateTotals(cart);

    var body = document.getElementById("mm-cart-modal-body");
    var footer = document.getElementById("mm-cart-modal-footer");
    if (!body || !footer) return;

    body.innerHTML =
      '<div style="background:#f8f9fa;border:1px solid #e5e5e5;border-left:4px solid #E84D1C;padding:10px 14px;border-radius:3px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
      '<span style="font-size:13px;color:#333;"><i class="fa fa-shopping-bag" style="color:#E84D1C;margin-right:6px;"></i><strong>' +
      cart.length +
      "</strong> kalem ürün (" +
      (totals.shipping === 0 ? "Ücretsiz Kargo" : "Kargo Dahil") +
      (totals.couponCode ? " • Kupon: <strong>" + totals.couponCode + "</strong>" : "") +
      ")</span>" +
      '<span style="font-size:16px;font-weight:700;color:#E84D1C;">Ödenecek Tutar: ' +
      formatPrice(totals.grandTotal) +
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
      '<select id="mm-ship-payment" class="form-control" onchange="motomotoTogglePaymentFields()">' +
      '<option value="Kredi / Banka Kartı">Kredi / Banka Kartı (3D Secure)</option>' +
      '<option value="Havale / EFT">Havale / EFT</option>' +
      '<option value="Kapıda Ödeme">Kapıda Nakit / Kart ile Ödeme</option>' +
      "</select>" +
      "</div></div>" +
      "</div>" +
      '<div id="mm-card-box" style="background:#f9f9f9;border:1px solid #e0e0e0;border-left:4px solid #272626;padding:12px 14px;border-radius:4px;margin-bottom:14px;">' +
      '<div style="font-size:13px;font-weight:700;color:#272626;margin-bottom:10px;"><i class="fa fa-credit-card" style="color:#E84D1C;margin-right:6px;"></i>Kart Bilgileri</div>' +
      '<div class="row">' +
      '<div class="col-sm-6"><div class="form-group">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Kart Üzerindeki İsim <span style="color:#E84D1C;">*</span></label>' +
      '<input type="text" id="mm-card-holder" class="form-control" placeholder="AD SOYAD" style="text-transform:uppercase;">' +
      "</div></div>" +
      '<div class="col-sm-6"><div class="form-group">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Kart Numarası <span style="color:#E84D1C;">*</span></label>' +
      '<input type="text" id="mm-card-number" class="form-control" maxlength="19" placeholder="0000 0000 0000 0000" oninput="motomotoFormatCardNumber(this)">' +
      "</div></div>" +
      "</div>" +
      '<div class="row">' +
      '<div class="col-sm-6"><div class="form-group" style="margin-bottom:6px;">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Son Kullanma Tarihi <span style="color:#E84D1C;">*</span></label>' +
      '<input type="text" id="mm-card-expiry" class="form-control" maxlength="5" placeholder="AA/YY" oninput="motomotoFormatExpiry(this)">' +
      "</div></div>" +
      '<div class="col-sm-6"><div class="form-group" style="margin-bottom:6px;">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;">Güvenlik Kodu (CVV) <span style="color:#E84D1C;">*</span></label>' +
      '<input type="password" id="mm-card-cvv" class="form-control" maxlength="3" placeholder="***" oninput="this.value=this.value.replace(/\\D/g,\'\').slice(0,3)">' +
      "</div></div>" +
      "</div>" +
      '<div style="font-size:11px;color:#666;margin-top:4px;"><i class="fa fa-lock" style="color:#27ae60;margin-right:4px;"></i>256-bit SSL güvenlik simülasyonu: Kart numaranız gizlenerek işlenir, tarayıcıda saklanmaz.</div>' +
      "</div>" +
      '<div id="mm-iban-box" style="display:none;background:#fef9e7;border:1px solid #f9e79f;border-left:4px solid #f39c12;padding:11px 14px;border-radius:4px;margin-bottom:14px;font-size:12px;color:#7d6608;">' +
      '<strong><i class="fa fa-university"></i> MOTOMOTO Banka Hesap Bilgileri:</strong><br>' +
      "Alıcı: <strong>MOTOMOTO Motosiklet Ekipmanları A.Ş.</strong><br>" +
      "IBAN: <strong>TR00 0000 0000 0000 0000 0000 00</strong> (Açıklama kısmına sipariş kodunu yazınız.)" +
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
      '<button type="button" class="btn" style="background:#27ae60;color:#fff;font-weight:700;" onclick="motomotoSubmitOrder()"><i class="fa fa-check"></i> Ödemeyi Yap ve Siparişi Onayla</button>';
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
          '<i class="fa fa-exclamation-triangle"></i> Lütfen <strong>Ad Soyad, Telefon, İl/İlçe ve Açık Teslimat Adresi</strong> alanlarını eksiksiz doldurun.';
      }
      return;
    }

    var maskedCard = "";
    if (payment === "Kredi / Banka Kartı") {
      var cardHolder = (document.getElementById("mm-card-holder").value || "").trim();
      var cardDigits = (document.getElementById("mm-card-number").value || "").replace(/\D/g, "");
      var cardExpiry = (document.getElementById("mm-card-expiry").value || "").trim();
      var cardCvv = (document.getElementById("mm-card-cvv").value || "").replace(/\D/g, "");

      if (!cardHolder || cardDigits.length < 16 || cardExpiry.length < 5 || cardCvv.length < 3) {
        if (errBox) {
          errBox.style.display = "block";
          errBox.innerHTML =
            '<i class="fa fa-exclamation-triangle"></i> Lütfen <strong>Kart Üzerindeki İsim, 16 Haneli Kart Numarası, Son Kullanma Tarihi (AA/YY) ve 3 Haneli CVV</strong> bilgilerini eksiksiz girin.';
        }
        return;
      }
      maskedCard = "**** **** **** " + cardDigits.slice(-4);
    }

    var cart = getCart();
    if (!cart.length) return;

    var totals = calculateTotals(cart);
    var orderCode = "MM-2026-" + Math.floor(1000 + Math.random() * 9000);
    var paymentSummary = maskedCard ? payment + " (" + maskedCard + ")" : payment;

    var orders = getOrders();
    orders.unshift({
      orderCode: orderCode,
      customer: name,
      phone: phone,
      city: city,
      address: address,
      payment: paymentSummary,
      note: note,
      status: "Sipariş Alındı",
      coupon: totals.couponCode,
      discount: totals.discount,
      total: totals.grandTotal,
      items: cart,
      date: new Date().toLocaleString("tr-TR")
    });
    saveOrders(orders);

    saveCart([]);
    localStorage.removeItem(COUPON_KEY);
    enhanceAdminOrders();

    var body = document.getElementById("mm-cart-modal-body");
    var footer = document.getElementById("mm-cart-modal-footer");
    if (body) {
      body.innerHTML =
        '<div style="text-align:center;padding:15px 10px;">' +
        '<i class="fa fa-check-circle" style="font-size:50px;color:#27ae60;margin-bottom:10px;"></i>' +
        '<h3 style="margin-top:0;color:#272626;font-weight:700;">Ödemeniz ve Siparişiniz Onaylandı!</h3>' +
        '<p style="color:#555;font-size:14px;margin-bottom:14px;">Sipariş Takip Kodunuz: <strong style="color:#E84D1C;">#' +
        orderCode +
        "</strong></p>" +
        '<div style="text-align:left;background:#f9f9f9;border:1px solid #e5e5e5;border-radius:4px;padding:14px;max-width:520px;margin:0 auto;font-size:13px;color:#333;">' +
        '<div style="margin-bottom:6px;"><strong>Alıcı:</strong> ' +
        escapeHtml(name) +
        " (" +
        escapeHtml(phone) +
        ")</div>" +
        '<div style="margin-bottom:6px;"><strong>Teslimat Adresi:</strong> ' +
        escapeHtml(address) +
        " — " +
        escapeHtml(city) +
        "</div>" +
        '<div style="margin-bottom:6px;"><strong>Ödeme Bilgisi:</strong> ' +
        escapeHtml(paymentSummary) +
        "</div>" +
        (totals.couponCode
          ? '<div style="margin-bottom:6px;color:#27ae60;"><strong>Uygulanan Kupon (' +
            totals.couponCode +
            "):</strong> -" +
            formatPrice(totals.discount) +
            "</div>"
          : "") +
        (note
          ? '<div style="margin-bottom:6px;"><strong>Sipariş Notu:</strong> ' +
            escapeHtml(note) +
            "</div>"
          : "") +
        '<div style="border-top:1px dashed #ccc;padding-top:8px;margin-top:8px;font-size:15px;"><strong>Ödenen Toplam Tutar:</strong> <span style="color:#E84D1C;font-weight:700;">' +
        formatPrice(totals.grandTotal) +
        "</span></div>" +
        "</div>" +
        '<div style="margin-top:14px;">' +
        '<button type="button" class="btn btn-sm" style="background:#E84D1C;color:#fff;font-weight:700;" onclick="motomotoCloseCart();motomotoOpenTrackModal(\'' +
        orderCode +
        '\')"><i class="fa fa-truck"></i> Siparişimi Takip Et</button>' +
        "</div>" +
        "</div>";
    }
    if (footer) {
      footer.innerHTML =
        '<button type="button" class="btn" style="background:#272626;color:#fff;" onclick="motomotoCloseCart()">Kapat</button>';
    }
  };

  function renderCartModal() {
    var cart = getCart();
    var body = document.getElementById("mm-cart-modal-body");
    var footer = document.getElementById("mm-cart-modal-footer");
    if (!body || !footer) return;

    if (cart.length === 0) {
      body.innerHTML =
        '<div style="text-align:center;padding:35px 15px;color:#777;">' +
        '<i class="fa fa-shopping-cart" style="font-size:44px;color:#ccc;margin-bottom:12px;"></i>' +
        '<p style="font-size:15px;margin-bottom:6px;">Sepetinizde henüz ürün bulunmuyor.</p>' +
        '<p style="font-size:12px;color:#999;">2.500 TL ve üzeri alışverişlerinizde kargo ücretsizdir.</p>' +
        "</div>";
      footer.innerHTML =
        '<a href="urunler.html" class="btn" style="background:#E84D1C;color:#fff;">Ürünleri İncele</a> ' +
        '<button type="button" class="btn btn-default" onclick="motomotoCloseCart()">Kapat</button>';
      return;
    }

    var rowsHtml = "";
    cart.forEach(function (item) {
      var lineTotal = item.price * item.qty;
      var imgTag = item.image
        ? '<img src="' +
          item.image +
          '" alt="" style="width:52px;height:52px;object-fit:contain;border:1px solid #eee;border-radius:3px;padding:2px;background:#fff;">'
        : '<div style="width:52px;height:52px;background:#f5f5f5;display:flex;align-items:center;justify-content:center;border-radius:3px;"><i class="fa fa-motorcycle" style="color:#E84D1C;"></i></div>';

      rowsHtml +=
        "<tr>" +
        '<td style="vertical-align:middle;width:62px;">' +
        imgTag +
        "</td>" +
        '<td style="vertical-align:middle;"><strong style="color:#272626;font-size:13px;">' +
        escapeHtml(item.name) +
        '</strong><br><span style="color:#777;font-size:12px;">Birim: ' +
        formatPrice(item.price) +
        "</span></td>" +
        '<td style="vertical-align:middle;white-space:nowrap;text-align:center;">' +
        '<button type="button" onclick="motomotoChangeQty(\'' +
        item.id +
        '\', -1)" style="width:26px;height:26px;border:1px solid #ddd;background:#f8f8f8;cursor:pointer;font-weight:700;">-</button>' +
        '<span style="display:inline-block;min-width:28px;text-align:center;font-weight:700;">' +
        item.qty +
        "</span>" +
        '<button type="button" onclick="motomotoChangeQty(\'' +
        item.id +
        '\', 1)" style="width:26px;height:26px;border:1px solid #ddd;background:#f8f8f8;cursor:pointer;font-weight:700;">+</button>' +
        "</td>" +
        '<td style="vertical-align:middle;text-align:right;font-weight:700;color:#E84D1C;white-space:nowrap;">' +
        formatPrice(lineTotal) +
        "</td>" +
        '<td style="vertical-align:middle;text-align:center;width:36px;">' +
        '<button type="button" title="Ürünü Sil" onclick="motomotoRemoveItem(\'' +
        item.id +
        '\')" style="border:none;background:transparent;color:#c0392b;cursor:pointer;font-size:15px;"><i class="fa fa-trash"></i></button>' +
        "</td>" +
        "</tr>";
    });

    var totals = calculateTotals(cart);
    var pct = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_LIMIT) * 100));

    var shippingBanner =
      totals.remaining === 0
        ? '<div style="background:#eafaf1;border:1px solid #27ae60;color:#1e8449;padding:10px 12px;border-radius:4px;margin-bottom:14px;font-size:13px;">' +
          '<i class="fa fa-truck"></i> Tebrikler! <strong>2.500 TL üzeri Ücretsiz Kargo</strong> avantajı kazandınız.' +
          '<div style="height:6px;background:#d4efdf;border-radius:3px;margin-top:6px;overflow:hidden;"><div style="width:100%;height:100%;background:#27ae60;"></div></div></div>'
        : '<div style="background:#fef5f1;border:1px solid #f5b7a1;color:#a04000;padding:10px 12px;border-radius:4px;margin-bottom:14px;font-size:13px;">' +
          '<i class="fa fa-truck"></i> Ücretsiz kargo için sepetinize <strong>' +
          formatPrice(totals.remaining) +
          "</strong> daha ürün ekleyin!" +
          '<div style="height:6px;background:#fadbd8;border-radius:3px;margin-top:6px;overflow:hidden;"><div style="width:' +
          pct +
          '%;height:100%;background:#E84D1C;"></div></div></div>';

    var couponHtml = totals.couponCode
      ? '<div style="background:#eafaf1;border:1px solid #27ae60;padding:8px 12px;border-radius:4px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#1e8449;">' +
        '<span><i class="fa fa-tag"></i> <strong>' +
        totals.couponCode +
        "</strong> uygulandı (" +
        totals.couponLabel +
        ")</span>" +
        '<button type="button" onclick="motomotoRemoveCoupon()" style="border:none;background:transparent;color:#c0392b;font-weight:700;cursor:pointer;">Kaldır</button>' +
        "</div>"
      : '<div style="display:flex;gap:6px;max-width:340px;">' +
        '<input type="text" id="mm-coupon-input" class="form-control input-sm" placeholder="Kupon kodu (Örn: MOTO10)" style="text-transform:uppercase;">' +
        '<button type="button" class="btn btn-sm" style="background:#272626;color:#fff;font-weight:700;" onclick="motomotoApplyCoupon()">Uygula</button>' +
        "</div>" +
        '<div id="mm-coupon-msg" style="display:none;font-size:12px;margin-top:5px;"></div>' +
        '<div style="font-size:11px;color:#888;margin-top:4px;">Aktif kodlar: <code>MOTO10</code> (%10), <code>SURUS500</code> (500 TL), <code>KOU2026</code> (%15)</div>';

    body.innerHTML =
      shippingBanner +
      '<div class="table-responsive"><table class="table table-hover" style="margin-bottom:10px;"><tbody>' +
      rowsHtml +
      "</tbody></table></div>" +
      '<div class="row" style="border-top:2px solid #eee;padding-top:12px;align-items:flex-start;">' +
      '<div class="col-sm-6" style="margin-bottom:12px;">' +
      '<label style="font-size:12px;font-weight:700;color:#272626;"><i class="fa fa-ticket" style="color:#E84D1C;"></i> İndirim Kuponu</label>' +
      couponHtml +
      "</div>" +
      '<div class="col-sm-6" style="text-align:right;font-size:14px;">' +
      '<div style="margin-bottom:4px;color:#555;">Ara Toplam: <strong>' +
      formatPrice(totals.subtotal) +
      "</strong></div>" +
      (totals.discount > 0
        ? '<div style="margin-bottom:4px;color:#27ae60;">Kupon İndirimi (' +
          totals.couponCode +
          "): <strong>-" +
          formatPrice(totals.discount) +
          "</strong></div>"
        : "") +
      '<div style="margin-bottom:6px;color:#555;">Kargo Ücreti: ' +
      (totals.shipping === 0
        ? '<strong style="color:#27ae60;">Ücretsiz (0 TL)</strong>'
        : "<strong>" + formatPrice(totals.shipping) + "</strong>") +
      "</div>" +
      '<div style="font-size:18px;color:#272626;font-weight:700;">Genel Toplam: <span style="color:#E84D1C;">' +
      formatPrice(totals.grandTotal) +
      "</span></div>" +
      "</div>" +
      "</div>";

    footer.innerHTML =
      '<button type="button" class="btn btn-default pull-left" onclick="motomotoClearCart()"><i class="fa fa-trash-o"></i> Sepeti Temizle</button>' +
      '<button type="button" class="btn btn-default" onclick="motomotoCloseCart()">Alışverişe Devam Et</button> ' +
      '<button type="button" class="btn" style="background:#E84D1C;color:#fff;font-weight:700;" onclick="motomotoShowCheckoutForm()">Teslimat ve Ödemeye Geç <i class="fa fa-arrow-right"></i></button>';
  }

  window.motomotoOpenCart = function () {
    renderCartModal();
    openModalById("mmCartModal");
  };

  window.motomotoCloseCart = function () {
    closeModalById("mmCartModal");
  };

  /* ==================== SİPARİŞ TAKİP MODALI ==================== */

  window.motomotoOpenTrackModal = function (prefillCode) {
    var orders = getOrders();
    var body = document.getElementById("mm-track-modal-body");
    if (!body) return;

    var recentHtml = "";
    if (orders.length > 0) {
      recentHtml =
        '<div style="margin-top:8px;font-size:12px;color:#666;">Son Siparişleriniz: ' +
        orders
          .slice(0, 4)
          .map(function (o) {
            return (
              '<button type="button" onclick="motomotoSearchOrder(\'' +
              escapeHtml(o.orderCode) +
              '\')" style="background:#f4f4f4;border:1px solid #ddd;border-radius:3px;padding:2px 8px;margin:2px;font-size:11px;cursor:pointer;color:#272626;font-weight:700;">#' +
              escapeHtml(o.orderCode) +
              "</button>"
            );
          })
          .join("") +
        "</div>";
    }

    var initialCode = prefillCode || (orders[0] ? orders[0].orderCode : "");

    body.innerHTML =
      '<div style="display:flex;gap:8px;">' +
      '<input type="text" id="mm-track-input" class="form-control" value="' +
      escapeHtml(initialCode) +
      '" placeholder="Sipariş kodunuzu girin (Örn: MM-2026-4819)" style="text-transform:uppercase;">' +
      '<button type="button" class="btn" style="background:#E84D1C;color:#fff;font-weight:700;" onclick="motomotoSearchOrder()"><i class="fa fa-search"></i> Sorgula</button>' +
      "</div>" +
      recentHtml +
      '<div id="mm-track-result" style="margin-top:16px;"></div>';

    openModalById("mmTrackModal");
    if (initialCode) window.motomotoSearchOrder(initialCode);
  };

  window.motomotoSearchOrder = function (codeOverride) {
    var input = document.getElementById("mm-track-input");
    var resultBox = document.getElementById("mm-track-result");
    if (!resultBox) return;

    var query = (codeOverride || (input ? input.value : "") || "")
      .trim()
      .toUpperCase()
      .replace(/^#/, "");
    if (input && codeOverride) input.value = query;

    if (!query) {
      resultBox.innerHTML =
        '<div class="alert alert-warning" style="margin-bottom:0;">Lütfen sipariş takip numaranızı girin.</div>';
      return;
    }

    var orders = getOrders();
    var found = orders.find(function (o) {
      return String(o.orderCode).toUpperCase() === query;
    });

    if (!found) {
      resultBox.innerHTML =
        '<div class="alert alert-danger" style="margin-bottom:0;"><i class="fa fa-exclamation-circle"></i> <strong>#' +
        escapeHtml(query) +
        "</strong> numaralı sipariş kaydı bulunamadı.</div>";
      return;
    }

    var status = found.status || "Sipariş Alındı";
    var stepIndex = 1;
    if (status === "Hazırlanıyor") stepIndex = 2;
    else if (status === "Kargoya Verildi") stepIndex = 3;
    else if (status === "Teslim Edildi") stepIndex = 4;
    else if (status === "İptal Edildi") stepIndex = 0;

    var steps = [
      { idx: 1, label: "Sipariş Alındı", icon: "fa-check" },
      { idx: 2, label: "Hazırlanıyor", icon: "fa-cogs" },
      { idx: 3, label: "Kargoya Verildi", icon: "fa-truck" },
      { idx: 4, label: "Teslim Edildi", icon: "fa-home" }
    ];

    var stepsHtml =
      stepIndex === 0
        ? '<div class="alert alert-danger"><i class="fa fa-ban"></i> Bu sipariş iptal edilmiştir.</div>'
        : '<div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:16px;text-align:center;">' +
          steps
            .map(function (st) {
              var active = stepIndex >= st.idx;
              var bg = active ? "#27ae60" : "#eee";
              var color = active ? "#fff" : "#888";
              return (
                '<div style="flex:1;background:' +
                bg +
                ";color:" +
                color +
                ';padding:10px 6px;border-radius:4px;font-size:12px;font-weight:700;">' +
                '<i class="fa ' +
                st.icon +
                '" style="display:block;font-size:16px;margin-bottom:4px;"></i>' +
                st.label +
                "</div>"
              );
            })
            .join("") +
          "</div>";

    var itemsList = (found.items || [])
      .map(function (it) {
        return "<li>" + escapeHtml(it.name) + " × " + it.qty + " (" + formatPrice(it.price * it.qty) + ")</li>";
      })
      .join("");

    resultBox.innerHTML =
      stepsHtml +
      '<div style="background:#f9f9f9;border:1px solid #e5e5e5;border-left:4px solid #E84D1C;padding:14px;border-radius:4px;font-size:13px;">' +
      '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;">' +
      '<span><strong>Sipariş No:</strong> <span style="color:#E84D1C;font-weight:700;">#' +
      escapeHtml(found.orderCode) +
      "</span></span>" +
      '<span><strong>Tarih:</strong> ' +
      escapeHtml(found.date) +
      "</span>" +
      "</div>" +
      '<div style="margin-bottom:6px;"><strong>Alıcı:</strong> ' +
      escapeHtml(found.customer) +
      " — " +
      escapeHtml(found.city) +
      "</div>" +
      '<div style="margin-bottom:6px;"><strong>Teslimat Adresi:</strong> ' +
      escapeHtml(found.address) +
      "</div>" +
      '<div style="margin-bottom:8px;"><strong>Ödeme:</strong> ' +
      escapeHtml(found.payment) +
      "</div>" +
      '<div style="margin-bottom:6px;"><strong>Sipariş İçeriği:</strong><ul style="margin:4px 0 0 18px;">' +
      itemsList +
      "</ul></div>" +
      '<div style="border-top:1px dashed #ccc;padding-top:8px;margin-top:8px;text-align:right;font-size:15px;"><strong>Toplam Tutar:</strong> <span style="color:#E84D1C;font-weight:700;">' +
      formatPrice(found.total) +
      "</span></div>" +
      "</div>";
  };

  /* ==================== FAVORİLERİM (İSTEK LİSTESİ) ==================== */

  window.motomotoToggleFav = function (product) {
    if (!product || !product.id) return;
    var favs = getFavs();
    var idx = favs.findIndex(function (f) {
      return String(f.id) === String(product.id);
    });
    if (idx !== -1) {
      favs.splice(idx, 1);
      saveFavs(favs);
      showToast("<strong>" + escapeHtml(product.name) + "</strong> favorilerden çıkarıldı.");
    } else {
      favs.push({
        id: String(product.id),
        name: product.name,
        price: parsePrice(product.price),
        image: product.image || ""
      });
      saveFavs(favs);
      showToast("<strong>" + escapeHtml(product.name) + "</strong> favorilere eklendi.", "Favorilerim", "motomotoOpenFavModal");
    }
    if (document.getElementById("mmFavModal") && document.getElementById("mmFavModal").classList.contains("in")) {
      renderFavModal();
    }
  };

  function syncFavoriteIcons() {
    var favs = getFavs();
    var favIds = favs.map(function (f) { return String(f.id); });
    document.querySelectorAll(".mm-fav-btn").forEach(function (btn) {
      var id = btn.getAttribute("data-fav-id");
      var isFav = favIds.indexOf(String(id)) !== -1;
      btn.style.color = isFav ? "#E84D1C" : "#999";
      btn.title = isFav ? "Favorilerden Çıkar" : "Favorilere Ekle";
    });
  }

  function renderFavModal() {
    var favs = getFavs();
    var body = document.getElementById("mm-fav-modal-body");
    if (!body) return;

    if (!favs.length) {
      body.innerHTML =
        '<div style="text-align:center;padding:30px 15px;color:#777;">' +
        '<i class="fa fa-heart-o" style="font-size:40px;color:#ccc;margin-bottom:10px;"></i>' +
        '<p style="font-size:14px;margin-bottom:0;">Favori listenizde henüz ekipman bulunmuyor. Ürün kartlarındaki kalp ikonuna tıklayarak kaydedebilirsiniz.</p>' +
        "</div>";
      return;
    }

    var rows = favs
      .map(function (item) {
        var img = item.image
          ? '<img src="' + item.image + '" style="width:48px;height:48px;object-fit:contain;border:1px solid #eee;border-radius:3px;">'
          : '<i class="fa fa-motorcycle" style="color:#E84D1C;font-size:22px;"></i>';
        return (
          "<tr>" +
          '<td style="width:58px;vertical-align:middle;">' +
          img +
          "</td>" +
          '<td style="vertical-align:middle;"><strong>' +
          escapeHtml(item.name) +
          '</strong><br><span style="color:#E84D1C;font-weight:700;">' +
          formatPrice(item.price) +
          "</span></td>" +
          '<td style="vertical-align:middle;text-align:right;white-space:nowrap;">' +
          '<button type="button" class="btn btn-xs" style="background:#E84D1C;color:#fff;font-weight:700;margin-right:5px;" onclick="motomotoAddToCart({id:\'' +
          escapeHtml(item.id) +
          "',name:'" +
          escapeHtml(item.name).replace(/'/g, "\\'") +
          "',price:" +
          item.price +
          ",image:'" +
          escapeHtml(item.image) +
          '\',qty:1})"><i class="fa fa-shopping-cart"></i> Sepete Ekle</button>' +
          '<button type="button" class="btn btn-xs btn-default" onclick="motomotoToggleFav({id:\'' +
          escapeHtml(item.id) +
          "',name:'" +
          escapeHtml(item.name).replace(/'/g, "\\'") +
          '\'})"><i class="fa fa-trash"></i></button>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    body.innerHTML = '<div class="table-responsive"><table class="table table-hover" style="margin-bottom:0;"><tbody>' + rows + "</tbody></table></div>";
  }

  window.motomotoOpenFavModal = function () {
    renderFavModal();
    openModalById("mmFavModal");
  };

  window.motomotoOpenSizeGuide = function () {
    openModalById("mmSizeGuideModal");
  };

  /* ==================== ÜST MENÜ VE MODALLARI ENJEKTE ET ==================== */

  function injectUI() {
    var navList = document.querySelector(".pre-header .additional-nav ul");
    if (navList && !document.getElementById("mm-topbar-cart-li")) {
      var trackLi = document.createElement("li");
      trackLi.id = "mm-topbar-track-li";
      trackLi.innerHTML =
        '<a href="javascript:void(0)" onclick="motomotoOpenTrackModal()" style="font-weight:600;">' +
        '<i class="fa fa-truck" style="color:#E84D1C;"></i> Sipariş Takip</a>';
      navList.appendChild(trackLi);

      var favLi = document.createElement("li");
      favLi.id = "mm-topbar-fav-li";
      favLi.innerHTML =
        '<a href="javascript:void(0)" onclick="motomotoOpenFavModal()" style="font-weight:600;">' +
        '<i class="fa fa-heart" style="color:#E84D1C;"></i> Favorilerim (<span class="mm-fav-count">0</span>)</a>';
      navList.appendChild(favLi);

      var cartLi = document.createElement("li");
      cartLi.id = "mm-topbar-cart-li";
      cartLi.innerHTML =
        '<a href="javascript:void(0)" onclick="motomotoOpenCart()" style="color:#E84D1C;font-weight:700;">' +
        '<i class="fa fa-shopping-cart"></i> Sepetim (<span class="mm-cart-count">0</span>)</a>';
      navList.appendChild(cartLi);
    }

    if (!document.getElementById("mmCartModal")) {
      var container = document.createElement("div");
      container.innerHTML =
        '<div class="modal fade" id="mmCartModal" tabindex="-1" role="dialog" aria-hidden="true">' +
        '<div class="modal-dialog modal-lg" role="document"><div class="modal-content">' +
        '<div class="modal-header" style="background:#272626;color:#fff;">' +
        '<button type="button" class="close" onclick="motomotoCloseCart()" style="color:#fff;opacity:0.9;">&times;</button>' +
        '<h4 class="modal-title" style="color:#fff;font-weight:700;"><i class="fa fa-shopping-cart" style="color:#E84D1C;margin-right:8px;"></i>MOTOMOTO Alışveriş Sepetim</h4>' +
        '</div><div class="modal-body" id="mm-cart-modal-body"></div><div class="modal-footer" id="mm-cart-modal-footer"></div>' +
        "</div></div></div>" +

        '<div class="modal fade" id="mmTrackModal" tabindex="-1" role="dialog" aria-hidden="true">' +
        '<div class="modal-dialog modal-lg" role="document"><div class="modal-content">' +
        '<div class="modal-header" style="background:#272626;color:#fff;">' +
        '<button type="button" class="close" onclick="closeModalById(\'mmTrackModal\')" style="color:#fff;opacity:0.9;">&times;</button>' +
        '<h4 class="modal-title" style="color:#fff;font-weight:700;"><i class="fa fa-truck" style="color:#E84D1C;margin-right:8px;"></i>MOTOMOTO Sipariş ve Kargo Takip</h4>' +
        '</div><div class="modal-body" id="mm-track-modal-body"></div>' +
        '<div class="modal-footer"><button type="button" class="btn btn-default" onclick="closeModalById(\'mmTrackModal\')">Kapat</button></div>' +
        "</div></div></div>" +

        '<div class="modal fade" id="mmFavModal" tabindex="-1" role="dialog" aria-hidden="true">' +
        '<div class="modal-dialog" role="document"><div class="modal-content">' +
        '<div class="modal-header" style="background:#272626;color:#fff;">' +
        '<button type="button" class="close" onclick="closeModalById(\'mmFavModal\')" style="color:#fff;opacity:0.9;">&times;</button>' +
        '<h4 class="modal-title" style="color:#fff;font-weight:700;"><i class="fa fa-heart" style="color:#E84D1C;margin-right:8px;"></i>Favori Ekipmanlarım</h4>' +
        '</div><div class="modal-body" id="mm-fav-modal-body"></div>' +
        '<div class="modal-footer"><button type="button" class="btn btn-default" onclick="closeModalById(\'mmFavModal\')">Kapat</button></div>' +
        "</div></div></div>" +

        '<div class="modal fade" id="mmSizeGuideModal" tabindex="-1" role="dialog" aria-hidden="true">' +
        '<div class="modal-dialog modal-lg" role="document"><div class="modal-content">' +
        '<div class="modal-header" style="background:#272626;color:#fff;">' +
        '<button type="button" class="close" onclick="closeModalById(\'mmSizeGuideModal\')" style="color:#fff;opacity:0.9;">&times;</button>' +
        '<h4 class="modal-title" style="color:#fff;font-weight:700;"><i class="fa fa-arrows-h" style="color:#E84D1C;margin-right:8px;"></i>Motosiklet Ekipmanları Beden Rehberi</h4>' +
        '</div><div class="modal-body">' +
        '<div class="row">' +
        '<div class="col-sm-6"><h5><strong>Kask Ölçü Tablosu (Baş Çevresi)</strong></h5>' +
        '<table class="table table-bordered table-condensed"><thead><tr><th>Beden</th><th>Baş Çevresi (cm)</th></tr></thead><tbody>' +
        "<tr><td>XS</td><td>53 - 54 cm</td></tr><tr><td>S</td><td>55 - 56 cm</td></tr><tr><td>M</td><td>57 - 58 cm</td></tr><tr><td>L</td><td>59 - 60 cm</td></tr><tr><td>XL</td><td>61 - 62 cm</td></tr>" +
        "</tbody></table></div>" +
        '<div class="col-sm-6"><h5><strong>Mont & Ceket Ölçü Tablosu</strong></h5>' +
        '<table class="table table-bordered table-condensed"><thead><tr><th>Beden</th><th>Göğüs (cm)</th><th>Bel (cm)</th></tr></thead><tbody>' +
        "<tr><td>S (48)</td><td>94 - 98</td><td>80 - 84</td></tr><tr><td>M (50)</td><td>98 - 102</td><td>84 - 88</td></tr><tr><td>L (52)</td><td>102 - 106</td><td>88 - 92</td></tr><tr><td>XL (54)</td><td>106 - 110</td><td>92 - 96</td></tr>" +
        "</tbody></table></div>" +
        "</div>" +
        '<p style="font-size:12px;color:#666;margin-bottom:0;"><i class="fa fa-info-circle" style="color:#E84D1C;"></i> Kask seçiminde yanak pedlerinin ilk kullanımda yüzü sıkı kavraması normaldir; zamanla baş yapısına uyum sağlar.</p>' +
        '</div><div class="modal-footer"><button type="button" class="btn btn-default" onclick="closeModalById(\'mmSizeGuideModal\')">Kapat</button></div>' +
        "</div></div></div>";

      while (container.firstChild) {
        document.body.appendChild(container.firstChild);
      }
    }

    window.closeModalById = closeModalById;
    seedDefaultOrders();
    updateBadges();
  }

  /* ==================== ÜRÜN KARTLARI (SEPET + FAVORİ) ==================== */

  function enhanceProductCards() {
    var cards = document.querySelectorAll(".product-item");
    cards.forEach(function (card) {
      if (card.getAttribute("data-mm-cart-ready") === "1") return;
      card.setAttribute("data-mm-cart-ready", "1");
      card.style.position = "relative";

      var titleEl = card.querySelector("h3 a, h3");
      var priceEl = card.querySelector(".pi-price");
      var imgEl = card.querySelector("img");
      if (!titleEl || !priceEl) return;

      var name = titleEl.textContent.trim();
      var href = titleEl.getAttribute("href") || "";
      var idMatch = href.match(/[?&]id=([^&]+)/);
      var id = idMatch ? idMatch[1] : name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      var price = parsePrice(priceEl.textContent);
      var image = imgEl ? imgEl.getAttribute("src") : "";

      var favBtn = document.createElement("button");
      favBtn.type = "button";
      favBtn.className = "mm-fav-btn";
      favBtn.setAttribute("data-fav-id", id);
      favBtn.innerHTML = '<i class="fa fa-heart"></i>';
      favBtn.style.cssText =
        "position:absolute;top:10px;right:10px;z-index:10;width:30px;height:30px;border-radius:50%;background:#fff;border:1px solid #eee;box-shadow:0 2px 6px rgba(0,0,0,0.12);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;color:#999;";
      favBtn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        window.motomotoToggleFav({ id: id, name: name, price: price, image: image });
      };
      card.appendChild(favBtn);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = '<i class="fa fa-shopping-cart"></i> SEPETE EKLE';
      btn.style.cssText =
        "display:block;width:100%;clear:both;margin-top:10px;padding:7px 10px;background:#E84D1C;color:#fff;border:none;border-radius:2px;font-size:12px;font-weight:700;letter-spacing:0.4px;cursor:pointer;transition:background 0.2s;";
      btn.onmouseover = function () { btn.style.background = "#272626"; };
      btn.onmouseout = function () { btn.style.background = "#E84D1C"; };
      btn.onclick = function (e) {
        e.preventDefault();
        window.motomotoAddToCart({ id: id, name: name, price: price, image: image, qty: 1 });
      };
      card.appendChild(btn);
    });
    syncFavoriteIcons();
  }

  /* ==================== ÜRÜN DETAY (BEDEN SEÇİMİ + REHBER + SEPET) ==================== */

  function enhanceDetailPage() {
    if (window.location.pathname.indexOf("urun-detay") === -1) return;
    if (document.getElementById("mm-detail-cart-box")) return;

    var params = new URLSearchParams(window.location.search);
    var urlId = params.get("id");
    var productData = null;

    try {
      var stored = JSON.parse(localStorage.getItem("motomoto_products")) || [];
      if (urlId) {
        productData = stored.find(function (p) { return String(p.id) === String(urlId); });
      }
    } catch (e) {}

    var titleNode = document.querySelector("#urun-baslik, .product-page h1, .product-page h2, h1");
    var priceNode = document.querySelector("#urun-fiyat, .price strong, .pi-price");
    var imgNode = document.querySelector("#urun-gorsel, .product-main-image img, .product-page img");

    var baseName = (productData && (productData.name || productData.ad)) || (titleNode && titleNode.textContent.trim()) || "";
    var price = (productData && (productData.price || productData.fiyat)) || (priceNode && parsePrice(priceNode.textContent)) || 0;
    var image = (productData && (productData.image || productData.resim)) || (imgNode && imgNode.getAttribute("src")) || "";
    var baseId = urlId || (productData && productData.id) || baseName.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    if (!baseName || !priceNode) return;

    var targetContainer = document.querySelector(".product-page-cart") || priceNode.parentNode;
    if (!targetContainer) return;

    var sizes = ["XS", "S", "M", "L", "XL"];
    var defaultSize = "L";
    if (/bot|ayakkab|çizme/i.test(baseName)) {
      sizes = ["40", "41", "42", "43", "44", "45"];
      defaultSize = "42";
    } else if (/interkom|çanta|kilit|branda|bakım|yağ|sprey|tutucu/i.test(baseName)) {
      sizes = ["Standart"];
      defaultSize = "Standart";
    }
    var selectedSize = defaultSize;

    var sizeBtnsHtml = sizes
      .map(function (sz) {
        var active = sz === defaultSize;
        return (
          '<button type="button" class="mm-size-opt" data-size="' +
          sz +
          '" style="min-width:36px;height:32px;padding:0 10px;border:1px solid ' +
          (active ? "#E84D1C" : "#ddd") +
          ";background:" +
          (active ? "#E84D1C" : "#fff") +
          ";color:" +
          (active ? "#fff" : "#333") +
          ';font-weight:700;font-size:12px;cursor:pointer;border-radius:2px;">' +
          sz +
          "</button>"
        );
      })
      .join("");

    var box = document.createElement("div");
    box.id = "mm-detail-cart-box";
    box.style.cssText =
      "margin:18px 0;padding:15px;background:#f9f9f9;border:1px solid #eee;border-left:4px solid #E84D1C;";
    box.innerHTML =
      '<div style="margin-bottom:12px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
      '<span style="font-size:12px;font-weight:700;color:#272626;">Beden / Numara Seçimi: <strong id="mm-selected-size-lbl" style="color:#E84D1C;">' +
      defaultSize +
      "</strong></span>" +
      '<a href="javascript:void(0)" onclick="motomotoOpenSizeGuide()" style="font-size:12px;color:#E84D1C;font-weight:600;"><i class="fa fa-arrows-h"></i> Beden Rehberi</a>' +
      "</div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
      sizeBtnsHtml +
      "</div>" +
      "</div>" +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<div style="display:flex;align-items:center;border:1px solid #ddd;background:#fff;">' +
      '<button type="button" id="mm-det-minus" style="width:32px;height:36px;border:none;background:#f4f4f4;font-weight:700;cursor:pointer;">-</button>' +
      '<input type="text" id="mm-det-qty" value="1" readonly style="width:40px;height:36px;border:none;text-align:center;font-weight:700;background:#fff;">' +
      '<button type="button" id="mm-det-plus" style="width:32px;height:36px;border:none;background:#f4f4f4;font-weight:700;cursor:pointer;">+</button>' +
      "</div>" +
      '<button type="button" id="mm-det-add" style="height:38px;padding:0 20px;background:#E84D1C;color:#fff;border:none;font-weight:700;font-size:13px;cursor:pointer;letter-spacing:0.5px;">' +
      '<i class="fa fa-shopping-cart"></i> SEPETE EKLE</button>' +
      '<button type="button" id="mm-det-fav" style="height:38px;padding:0 14px;background:#fff;color:#272626;border:1px solid #ddd;font-size:12px;font-weight:700;cursor:pointer;">' +
      '<i class="fa fa-heart" style="color:#E84D1C;"></i> Favorilere Ekle</button>' +
      "</div>";

    targetContainer.appendChild(box);

    box.querySelectorAll(".mm-size-opt").forEach(function (btn) {
      btn.onclick = function () {
        selectedSize = btn.getAttribute("data-size");
        document.getElementById("mm-selected-size-lbl").textContent = selectedSize;
        box.querySelectorAll(".mm-size-opt").forEach(function (b) {
          var isSel = b.getAttribute("data-size") === selectedSize;
          b.style.borderColor = isSel ? "#E84D1C" : "#ddd";
          b.style.background = isSel ? "#E84D1C" : "#fff";
          b.style.color = isSel ? "#fff" : "#333";
        });
      };
    });

    var qtyInput = document.getElementById("mm-det-qty");
    document.getElementById("mm-det-minus").onclick = function () {
      var v = parseInt(qtyInput.value, 10) || 1;
      if (v > 1) qtyInput.value = v - 1;
    };
    document.getElementById("mm-det-plus").onclick = function () {
      var v = parseInt(qtyInput.value, 10) || 1;
      qtyInput.value = v + 1;
    };
    document.getElementById("mm-det-add").onclick = function () {
      var finalName = selectedSize === "Standart" ? baseName : baseName + " (Beden: " + selectedSize + ")";
      var finalId = baseId + "-" + selectedSize.toLowerCase();
      window.motomotoAddToCart({
        id: finalId,
        name: finalName,
        price: price,
        image: image,
        qty: parseInt(qtyInput.value, 10) || 1
      });
    };
    document.getElementById("mm-det-fav").onclick = function () {
      window.motomotoToggleFav({ id: baseId, name: baseName, price: price, image: image });
    };
  }

  /* ==================== ÜRÜNLER SAYFASI ANLIK ARAMA VE SIRALAMA ==================== */

  function enhanceCatalogFilter() {
    if (window.location.pathname.toLowerCase().indexOf("urunler") === -1) return;
    if (document.getElementById("mm-catalog-toolbar")) return;

    var cards = Array.prototype.slice.call(document.querySelectorAll(".product-item"));
    if (!cards.length) return;

    var firstWrapper = cards[0].closest('[class*="col-"]') || cards[0];
    var gridParent = firstWrapper.parentNode;
    if (!gridParent) return;

    cards.forEach(function (card, idx) {
      var wrap = card.closest('[class*="col-"]') || card;
      wrap.setAttribute("data-mm-orig-idx", String(idx));
    });

    var toolbar = document.createElement("div");
    toolbar.id = "mm-catalog-toolbar";
    toolbar.style.cssText =
      "background:#fff;border:1px solid #e5e5e5;border-left:4px solid #E84D1C;padding:12px 15px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;";
    toolbar.innerHTML =
      '<div style="flex:1;min-width:220px;position:relative;">' +
      '<input type="text" id="mm-catalog-search" class="form-control" placeholder="Marka veya ekipman ara... (Örn: Shoei, Alpinestars, Kask)">' +
      "</div>" +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
      '<select id="mm-catalog-sort" class="form-control" style="width:auto;min-width:190px;">' +
      '<option value="default">Varsayılan Sıralama</option>' +
      '<option value="price-asc">Fiyat: Düşükten Yükseğe</option>' +
      '<option value="price-desc">Fiyat: Yüksekten Düşüğe</option>' +
      '<option value="name-asc">İsim: A - Z</option>' +
      "</select>" +
      '<span id="mm-catalog-count" style="font-size:12px;font-weight:700;color:#555;white-space:nowrap;">' +
      cards.length +
      " ürün gösteriliyor</span>" +
      "</div>";

    gridParent.parentNode.insertBefore(toolbar, gridParent);

    function applyFilterAndSort() {
      var q = (document.getElementById("mm-catalog-search").value || "").trim().toLowerCase();
      var sortVal = document.getElementById("mm-catalog-sort").value;

      var currentCards = Array.prototype.slice.call(gridParent.querySelectorAll(".product-item"));
      var items = currentCards.map(function (c) {
        var wrap = c.closest('[class*="col-"]') || c;
        var title = (c.querySelector("h3") ? c.querySelector("h3").textContent : c.textContent).trim();
        var price = c.querySelector(".pi-price") ? parsePrice(c.querySelector(".pi-price").textContent) : 0;
        var orig = parseInt(wrap.getAttribute("data-mm-orig-idx") || "0", 10);
        return { wrap: wrap, text: c.textContent.toLowerCase(), title: title, price: price, orig: orig };
      });

      items.sort(function (a, b) {
        if (sortVal === "price-asc") return a.price - b.price;
        if (sortVal === "price-desc") return b.price - a.price;
        if (sortVal === "name-asc") return a.title.localeCompare(b.title, "tr");
        return a.orig - b.orig;
      });

      var visibleCount = 0;
      items.forEach(function (it) {
        gridParent.appendChild(it.wrap);
        var match = !q || it.text.indexOf(q) !== -1;
        it.wrap.style.display = match ? "" : "none";
        if (match) visibleCount++;
      });

      document.getElementById("mm-catalog-count").textContent = visibleCount + " ürün gösteriliyor";
    }

    document.getElementById("mm-catalog-search").oninput = applyFilterAndSort;
    document.getElementById("mm-catalog-sort").onchange = applyFilterAndSort;
  }

  /* ==================== YÖNETİM PANELİ: GELEN SİPARİŞLER ==================== */

  window.motomotoUpdateOrderStatus = function (orderCode, newStatus) {
    var orders = getOrders();
    var target = orders.find(function (o) { return o.orderCode === orderCode; });
    if (!target) return;
    target.status = newStatus;
    saveOrders(orders);
    enhanceAdminOrders();
    showToast("<strong>#" + escapeHtml(orderCode) + "</strong> durumu güncellendi: <strong>" + escapeHtml(newStatus) + "</strong>");
  };

  window.motomotoDeleteOrder = function (orderCode) {
    var orders = getOrders().filter(function (o) { return o.orderCode !== orderCode; });
    saveOrders(orders);
    enhanceAdminOrders();
    showToast("<strong>#" + escapeHtml(orderCode) + "</strong> sipariş kaydı silindi.");
  };

  function enhanceAdminOrders() {
    var isAdmin =
      /yonetim|admin|panel/i.test(window.location.pathname) ||
      /Yönetim Paneli/i.test(document.title);
    if (!isAdmin) return;

    var host = document.querySelector(".main .container") || document.querySelector(".container");
    if (!host) return;

    var panel = document.getElementById("mm-admin-orders-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "mm-admin-orders-panel";
      panel.style.cssText =
        "background:#fff;border:1px solid #e0e0e0;border-top:4px solid #E84D1C;border-radius:4px;padding:18px;margin:20px 0;box-shadow:0 2px 8px rgba(0,0,0,0.05);";
      host.appendChild(panel);
    }

    var orders = getOrders();
    var totalRevenue = orders.reduce(function (s, o) {
      return o.status === "İptal Edildi" ? s : s + (parseFloat(o.total) || 0);
    }, 0);
    var activeCount = orders.filter(function (o) {
      return o.status !== "Teslim Edildi" && o.status !== "İptal Edildi";
    }).length;

    var statuses = ["Sipariş Alındı", "Hazırlanıyor", "Kargoya Verildi", "Teslim Edildi", "İptal Edildi"];

    var rowsHtml = orders.length
      ? orders
          .map(function (o) {
            var itemsSummary = (o.items || [])
              .map(function (it) {
                return escapeHtml(it.name) + " (×" + it.qty + ")";
              })
              .join("<br>");
            var optionsHtml = statuses
              .map(function (st) {
                return '<option value="' + st + '"' + (o.status === st ? " selected" : "") + ">" + st + "</option>";
              })
              .join("");

            return (
              "<tr>" +
              '<td style="vertical-align:middle;"><strong style="color:#E84D1C;">#' +
              escapeHtml(o.orderCode) +
              '</strong><br><span style="font-size:11px;color:#777;">' +
              escapeHtml(o.date) +
              "</span></td>" +
              '<td style="vertical-align:middle;"><strong>' +
              escapeHtml(o.customer) +
              '</strong><br><span style="font-size:12px;color:#555;">' +
              escapeHtml(o.phone) +
              "</span></td>" +
              '<td style="vertical-align:middle;font-size:12px;max-width:200px;"><strong>' +
              escapeHtml(o.city) +
              "</strong><br>" +
              escapeHtml(o.address) +
              (o.note ? '<br><em style="color:#a04000;">Not: ' + escapeHtml(o.note) + "</em>" : "") +
              "</td>" +
              '<td style="vertical-align:middle;font-size:12px;">' +
              itemsSummary +
              "</td>" +
              '<td style="vertical-align:middle;font-size:12px;"><strong>' +
              formatPrice(o.total) +
              '</strong><br><span style="color:#666;">' +
              escapeHtml(o.payment) +
              "</span>" +
              (o.coupon ? '<br><span class="label label-success">' + escapeHtml(o.coupon) + "</span>" : "") +
              "</td>" +
              '<td style="vertical-align:middle;min-width:155px;">' +
              '<select class="form-control input-sm" onchange="motomotoUpdateOrderStatus(\'' +
              escapeHtml(o.orderCode) +
              "', this.value)\">" +
              optionsHtml +
              "</select></td>" +
              '<td style="vertical-align:middle;text-align:center;">' +
              '<button type="button" class="btn btn-xs btn-danger" title="Siparişi Sil" onclick="motomotoDeleteOrder(\'' +
              escapeHtml(o.orderCode) +
              '\')"><i class="fa fa-trash"></i></button>' +
              "</td>" +
              "</tr>"
            );
          })
          .join("")
      : '<tr><td colspan="7" style="text-align:center;color:#777;padding:20px;">Henüz müşteri siparişi bulunmuyor.</td></tr>';

    panel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
      '<h3 style="margin:0;font-weight:700;color:#272626;"><i class="fa fa-shopping-bag" style="color:#E84D1C;margin-right:8px;"></i>Gelen Müşteri Siparişleri Yönetimi</h3>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;font-size:12px;">' +
      '<span style="background:#f4f4f4;padding:6px 12px;border-radius:3px;">Toplam Sipariş: <strong>' +
      orders.length +
      "</strong></span>" +
      '<span style="background:#fef5f1;color:#a04000;padding:6px 12px;border-radius:3px;">Aktif Sipariş: <strong>' +
      activeCount +
      "</strong></span>" +
      '<span style="background:#eafaf1;color:#1e8449;padding:6px 12px;border-radius:3px;">Sipariş Cirosu: <strong>' +
      formatPrice(totalRevenue) +
      "</strong></span>" +
      "</div></div>" +
      '<div class="table-responsive"><table class="table table-bordered table-hover" style="margin-bottom:0;">' +
      '<thead style="background:#272626;color:#fff;"><tr>' +
      "<th>Sipariş Kodu</th><th>Müşteri</th><th>Teslimat Adresi</th><th>Alınan Ürünler</th><th>Tutar & Ödeme</th><th>Sipariş Durumu</th><th>İşlem</th>" +
      "</tr></thead><tbody>" +
      rowsHtml +
      "</tbody></table></div>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectUI();
    enhanceProductCards();
    enhanceCatalogFilter();
    enhanceAdminOrders();
    setTimeout(enhanceDetailPage, 250);

    var observer = new MutationObserver(function () {
  if(!document.getElementById("mm-card-title-fix")){var cst=document.createElement("style");cst.id="mm-card-title-fix";cst.textContent=".product-item h3{height:48px!important;line-height:22px!important;padding-bottom:0!important;margin-bottom:8px!important;overflow:hidden!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important}.product-item .pi-img-wrapper img{height:210px!important;width:100%!important;object-fit:contain!important;background:#fff!important}";(document.head||document.documentElement).appendChild(cst);}
  if(!document.getElementById("mm-preheader-fix")){var st=document.createElement("style");st.id="mm-preheader-fix";st.textContent="@media(min-width:992px){.pre-header .row::before,.pre-header .row::after{display:none!important}.pre-header .row{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:nowrap!important}.pre-header .additional-shop-info,.pre-header .additional-nav{width:auto!important;float:none!important;flex:0 0 auto!important;white-space:nowrap!important}.pre-header .additional-shop-info ul,.pre-header .additional-nav ul{float:none!important;margin:0!important;display:flex!important;align-items:center!important;flex-wrap:nowrap!important}.pre-header .additional-shop-info li,.pre-header .additional-nav li{float:none!important;white-space:nowrap!important;font-size:12px!important;padding-right:9px!important;margin-right:9px!important}.pre-header .additional-shop-info li:last-child,.pre-header .additional-nav li:last-child{padding-right:0!important;margin-right:0!important}}@media(min-width:992px) and (max-width:1199px){.pre-header .additional-shop-info li,.pre-header .additional-nav li{font-size:11px!important;padding-right:6px!important;margin-right:6px!important}}";(document.head||document.documentElement).appendChild(st);}
      enhanceProductCards();
      enhanceDetailPage();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();



