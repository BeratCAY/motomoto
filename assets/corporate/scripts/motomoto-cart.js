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

    var subtotal = cart.reduce(function (s, item) {
      return s + item.price * item.qty;
    }, 0);
    var shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;
    var grandTotal = subtotal + shipping;

    var body = document.getElementById("mm-cart-modal-body");
    var footer = document.getElementById("mm-cart-modal-footer");
    if (!body || !footer) return;

    body.innerHTML =
      '<div style="background:#f8f9fa;border:1px solid #e5e5e5;border-left:4px solid #E84D1C;padding:10px 14px;border-radius:3px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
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

    var subtotal = cart.reduce(function (s, item) {
      return s + item.price * item.qty;
    }, 0);
    var shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;
    var total = subtotal + shipping;
    var orderCode = "MM-2026-" + Math.floor(1000 + Math.random() * 9000);
    var paymentSummary = maskedCard ? payment + " (" + maskedCard + ")" : payment;

    try {
      var orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
      orders.unshift({
        orderCode: orderCode,
        customer: name,
        phone: phone,
        city: city,
        address: address,
        payment: paymentSummary,
        note: note,
        total: total,
        items: cart,
        date: new Date().toLocaleString("tr-TR"),
      });
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (e) {}

    saveCart([]);

    var body = document.getElementById("mm-cart-modal-body");
    var footer = document.getElementById("mm-cart-modal-footer");
    if (body) {
      body.innerHTML =
        '<div style="text-align:center;padding:15px 10px;">' +
        '<i class="fa fa-check-circle" style="font-size:50px;color:#27ae60;margin-bottom:10px;"></i>' +
        '<h3 style="margin-top:0;color:#272626;font-weight:700;">Ödemeniz ve Siparişiniz Onaylandı!</h3>' +
        '<p style="color:#555;font-size:14px;margin-bottom:14px;">Sipariş Numaranız: <strong style="color:#E84D1C;">#' +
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
        (note
          ? '<div style="margin-bottom:6px;"><strong>Sipariş Notu:</strong> ' +
            escapeHtml(note) +
            "</div>"
          : "") +
        '<div style="border-top:1px dashed #ccc;padding-top:8px;margin-top:8px;font-size:15px;"><strong>Ödenen Toplam Tutar:</strong> <span style="color:#E84D1C;font-weight:700;">' +
        formatPrice(total) +
        "</span></div>" +
        "</div>" +
        '<p style="color:#777;font-size:12px;margin-top:12px;">Ekipmanlarınız İzmit Merkez Depomuzdan hazırlanarak adresinize kargolanacaktır.</p>' +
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

    var subtotal = 0;
    var rowsHtml = "";

    cart.forEach(function (item) {
      var lineTotal = item.price * item.qty;
      subtotal += lineTotal;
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

    var remaining = Math.max(0, FREE_SHIPPING_LIMIT - subtotal);
    var pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_LIMIT) * 100));
    var shipping = remaining === 0 ? 0 : SHIPPING_COST;
    var grandTotal = subtotal + shipping;

    var shippingBanner =
      remaining === 0
        ? '<div style="background:#eafaf1;border:1px solid #27ae60;color:#1e8449;padding:10px 12px;border-radius:4px;margin-bottom:14px;font-size:13px;">' +
          '<i class="fa fa-truck"></i> Tebrikler! <strong>2.500 TL üzeri Ücretsiz Kargo</strong> avantajı kazandınız.' +
          '<div style="height:6px;background:#d4efdf;border-radius:3px;margin-top:6px;overflow:hidden;"><div style="width:100%;height:100%;background:#27ae60;"></div></div></div>'
        : '<div style="background:#fef5f1;border:1px solid #f5b7a1;color:#a04000;padding:10px 12px;border-radius:4px;margin-bottom:14px;font-size:13px;">' +
          '<i class="fa fa-truck"></i> Ücretsiz kargo için sepetinize <strong>' +
          formatPrice(remaining) +
          "</strong> daha ürün ekleyin!" +
          '<div style="height:6px;background:#fadbd8;border-radius:3px;margin-top:6px;overflow:hidden;"><div style="width:' +
          pct +
          '%;height:100%;background:#E84D1C;"></div></div></div>';

    body.innerHTML =
      shippingBanner +
      '<div class="table-responsive"><table class="table table-hover" style="margin-bottom:10px;"><tbody>' +
      rowsHtml +
      "</tbody></table></div>" +
      '<div style="border-top:2px solid #eee;padding-top:12px;text-align:right;font-size:14px;">' +
      '<div style="margin-bottom:4px;color:#555;">Ara Toplam: <strong>' +
      formatPrice(subtotal) +
      "</strong></div>" +
      '<div style="margin-bottom:6px;color:#555;">Kargo Ücreti: ' +
      (shipping === 0
        ? '<strong style="color:#27ae60;">Ücretsiz (0 TL)</strong>'
        : "<strong>" + formatPrice(shipping) + "</strong>") +
      "</div>" +
      '<div style="font-size:18px;color:#272626;font-weight:700;">Genel Toplam: <span style="color:#E84D1C;">' +
      formatPrice(grandTotal) +
      "</span></div>" +
      "</div>";

    footer.innerHTML =
      '<button type="button" class="btn btn-default pull-left" onclick="motomotoClearCart()"><i class="fa fa-trash-o"></i> Sepeti Temizle</button>' +
      '<button type="button" class="btn btn-default" onclick="motomotoCloseCart()">Alışverişe Devam Et</button> ' +
      '<button type="button" class="btn" style="background:#E84D1C;color:#fff;font-weight:700;" onclick="motomotoShowCheckoutForm()">Teslimat ve Ödemeye Geç <i class="fa fa-arrow-right"></i></button>';
  }

  window.motomotoOpenCart = function () {
    renderCartModal();
    var modalEl = document.getElementById("mmCartModal");
    if (!modalEl) return;
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
      window.jQuery("#mmCartModal").modal("show");
    } else {
      modalEl.style.display = "block";
      modalEl.classList.add("in");
    }
  };

  window.motomotoCloseCart = function () {
    var modalEl = document.getElementById("mmCartModal");
    if (!modalEl) return;
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
      window.jQuery("#mmCartModal").modal("hide");
    } else {
      modalEl.style.display = "none";
      modalEl.classList.remove("in");
    }
  };

  function injectCartUI() {
    var navList = document.querySelector(".pre-header .additional-nav ul");
    if (navList && !document.getElementById("mm-topbar-cart-li")) {
      var li = document.createElement("li");
      li.id = "mm-topbar-cart-li";
      li.innerHTML =
        '<a href="javascript:void(0)" onclick="motomotoOpenCart()" style="color:#E84D1C;font-weight:700;">' +
        '<i class="fa fa-shopping-cart"></i> Sepetim (<span class="mm-cart-count">0</span>)</a>';
      navList.appendChild(li);
    }

    if (!document.getElementById("mmCartModal")) {
      var modalDiv = document.createElement("div");
      modalDiv.innerHTML =
        '<div class="modal fade" id="mmCartModal" tabindex="-1" role="dialog" aria-hidden="true">' +
        '<div class="modal-dialog modal-lg" role="document">' +
        '<div class="modal-content">' +
        '<div class="modal-header" style="background:#272626;color:#fff;">' +
        '<button type="button" class="close" onclick="motomotoCloseCart()" style="color:#fff;opacity:0.9;">&times;</button>' +
        '<h4 class="modal-title" style="color:#fff;font-weight:700;"><i class="fa fa-shopping-cart" style="color:#E84D1C;margin-right:8px;"></i>MOTOMOTO Alışveriş Sepetim</h4>' +
        "</div>" +
        '<div class="modal-body" id="mm-cart-modal-body"></div>' +
        '<div class="modal-footer" id="mm-cart-modal-footer"></div>' +
        "</div></div></div>";
      document.body.appendChild(modalDiv.firstChild);
    }

    updateCartBadge();
  }

  function enhanceProductCards() {
    var cards = document.querySelectorAll(".product-item");
    cards.forEach(function (card) {
      if (card.getAttribute("data-mm-cart-ready") === "1") return;
      card.setAttribute("data-mm-cart-ready", "1");

      var titleEl = card.querySelector("h3 a, h3");
      var priceEl = card.querySelector(".pi-price");
      var imgEl = card.querySelector("img");
      if (!titleEl || !priceEl) return;

      var name = titleEl.textContent.trim();
      var href = titleEl.getAttribute("href") || "";
      var idMatch = href.match(/[?&]id=([^&]+)/);
      var id = idMatch
        ? idMatch[1]
        : name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      var price = parsePrice(priceEl.textContent);
      var image = imgEl ? imgEl.getAttribute("src") : "";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = '<i class="fa fa-shopping-cart"></i> SEPETE EKLE';
      btn.style.cssText =
        "display:block;width:100%;clear:both;margin-top:10px;padding:7px 10px;background:#E84D1C;color:#fff;border:none;border-radius:2px;font-size:12px;font-weight:700;letter-spacing:0.4px;cursor:pointer;transition:background 0.2s;";
      btn.onmouseover = function () {
        btn.style.background = "#272626";
      };
      btn.onmouseout = function () {
        btn.style.background = "#E84D1C";
      };
      btn.onclick = function (e) {
        e.preventDefault();
        window.motomotoAddToCart({
          id: id,
          name: name,
          price: price,
          image: image,
          qty: 1,
        });
      };

      card.appendChild(btn);
    });
  }

  function enhanceDetailPage() {
    if (window.location.pathname.indexOf("urun-detay") === -1) return;
    if (document.getElementById("mm-detail-cart-box")) return;

    var params = new URLSearchParams(window.location.search);
    var urlId = params.get("id");
    var productData = null;

    try {
      var stored = JSON.parse(localStorage.getItem("motomoto_products")) || [];
      if (urlId) {
        productData = stored.find(function (p) {
          return String(p.id) === String(urlId);
        });
      }
    } catch (e) {}

    var titleNode = document.querySelector(
      "#urun-baslik, .product-page h1, .product-page h2, h1"
    );
    var priceNode = document.querySelector(
      "#urun-fiyat, .price strong, .pi-price"
    );
    var imgNode = document.querySelector(
      "#urun-gorsel, .product-main-image img, .product-page img"
    );

    var name =
      (productData && (productData.name || productData.ad)) ||
      (titleNode && titleNode.textContent.trim()) ||
      "";
    var price =
      (productData && (productData.price || productData.fiyat)) ||
      (priceNode && parsePrice(priceNode.textContent)) ||
      0;
    var image =
      (productData && (productData.image || productData.resim)) ||
      (imgNode && imgNode.getAttribute("src")) ||
      "";
    var id =
      urlId ||
      (productData && productData.id) ||
      name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    if (!name || !priceNode) return;

    var targetContainer =
      document.querySelector(".product-page-cart") || priceNode.parentNode;
    if (!targetContainer) return;

    var box = document.createElement("div");
    box.id = "mm-detail-cart-box";
    box.style.cssText =
      "margin:18px 0;padding:14px;background:#f9f9f9;border:1px solid #eee;border-left:4px solid #E84D1C;display:flex;align-items:center;gap:12px;flex-wrap:wrap;";
    box.innerHTML =
      '<div style="display:flex;align-items:center;border:1px solid #ddd;background:#fff;">' +
      '<button type="button" id="mm-det-minus" style="width:32px;height:36px;border:none;background:#f4f4f4;font-weight:700;cursor:pointer;">-</button>' +
      '<input type="text" id="mm-det-qty" value="1" readonly style="width:40px;height:36px;border:none;text-align:center;font-weight:700;background:#fff;">' +
      '<button type="button" id="mm-det-plus" style="width:32px;height:36px;border:none;background:#f4f4f4;font-weight:700;cursor:pointer;">+</button>' +
      "</div>" +
      '<button type="button" id="mm-det-add" style="height:38px;padding:0 22px;background:#E84D1C;color:#fff;border:none;font-weight:700;font-size:13px;cursor:pointer;letter-spacing:0.5px;">' +
      '<i class="fa fa-shopping-cart"></i> SEPETE EKLE</button>' +
      '<button type="button" onclick="motomotoOpenCart()" style="height:38px;padding:0 14px;background:#272626;color:#fff;border:none;font-size:12px;cursor:pointer;">Sepeti Gör</button>';

    targetContainer.appendChild(box);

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
      window.motomotoAddToCart({
        id: id,
        name: name,
        price: price,
        image: image,
        qty: parseInt(qtyInput.value, 10) || 1,
      });
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectCartUI();
    enhanceProductCards();
    setTimeout(enhanceDetailPage, 250);

    var observer = new MutationObserver(function () {
      enhanceProductCards();
      enhanceDetailPage();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();

