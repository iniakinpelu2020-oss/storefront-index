/* Storefront Index — bespoke line-art plates, one per business.
   Strokes inherit currentColor; accents use var(--accent). */
(function () {
  var P = {
    pole: function () {
      var stripes = "";
      for (var i = -760; i < 760; i += 96) {
        stripes += '<line x1="238" y1="' + (300 + i) + '" x2="362" y2="' + (180 + i) + '" stroke="var(--accent)" stroke-width="30" stroke-opacity=".9"/>';
      }
      return (
        '<defs><clipPath id="clipPole"><rect x="256" y="150" width="88" height="470" rx="44"/></clipPath></defs>' +
        '<circle cx="300" cy="380" r="248" stroke="currentColor" stroke-opacity=".13"/>' +
        '<circle cx="300" cy="380" r="206" stroke="currentColor" stroke-opacity=".22" stroke-dasharray="2 12"/>' +
        '<path d="M300 132v-58M272 74h56" stroke="currentColor" stroke-opacity=".4"/>' +
        '<g clip-path="url(#clipPole)">' + stripes + '<rect x="256" y="150" width="88" height="470" fill="none"/></g>' +
        '<rect x="256" y="150" width="88" height="470" rx="44" stroke="currentColor" stroke-opacity=".55"/>' +
        '<rect x="279" y="150" width="6" height="470" stroke="currentColor" stroke-opacity=".25"/>' +
        '<circle cx="300" cy="380" r="20" fill="var(--accent)" fill-opacity=".16" stroke="var(--accent)"/>' +
        '<g stroke="currentColor" stroke-opacity=".5"><path d="M60 176h96M60 196h64M444 592h96M476 612h64"/></g>' +
        '<text x="60" y="126">CAMPUS CHAIR</text>' +
        '<text x="60" y="676">QUEUE LIVE / 24H</text>' +
        '<text x="432" y="186">01</text>'
      );
    },

    fade: function () {
      var dashes = "";
      for (var y = 210; y <= 560; y += 22) {
        var grow = 1 - Math.abs(y - 385) / 400;
        dashes += '<line x1="300" y1="' + y + '" x2="' + (300 + 74 * grow) + '" y2="' + y + '" stroke="currentColor" stroke-opacity="' + (0.2 + grow * 0.4).toFixed(2) + '"/>';
      }
      return (
        '<circle cx="330" cy="360" r="230" stroke="currentColor" stroke-opacity=".14"/>' +
        '<path d="M196 214c52-62 132-84 196-48 58 33 84 98 66 158-13 44-44 60-44 84 0 18 16 24 16 44 0 22-22 30-22 54v86" stroke="currentColor" stroke-opacity=".75" stroke-width="1.5"/>' +
        '<path d="M214 246c40-40 100-52 148-26 44 24 62 74 48 120-10 32-34 44-34 66" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="4 8"/>' +
        '<g stroke-width="1.4">' + dashes + '</g>' +
        '<path d="M300 210v298" stroke="currentColor" stroke-opacity=".14"/>' +
        '<circle cx="470" cy="500" r="6" fill="var(--accent)"/>' +
        '<path d="M436 466h68M470 432v68" stroke="currentColor" stroke-opacity=".28"/>' +
        '<text x="60" y="126">STYLE INDEX / 12</text>' +
        '<text x="60" y="676">DAMICO · IFE</text>' +
        '<text x="470" y="596">02</text>'
      );
    },

    silk: function () {
      var strands = "";
      var ys = [200, 268, 336, 404, 472, 540];
      for (var i = 0; i < ys.length; i++) {
        var y = ys[i];
        strands += '<path d="M72 ' + y + 'C190 ' + (y - 110) + ' 300 ' + (y + 130) + ' 528 ' + (y - 20) + '" stroke="currentColor" stroke-opacity="' + (0.75 - i * 0.09).toFixed(2) + '" stroke-width="1.4"/>';
      }
      return (
        '<circle cx="300" cy="374" r="212" stroke="currentColor" stroke-opacity=".12"/>' +
        '<path d="M118 566c70 40 300 40 368-14" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="2 9"/>' +
        '<g>' + strands + '</g>' +
        '<g stroke="currentColor" stroke-opacity=".55"><path d="M76 572v-40M92 572v-64M108 572v-40M124 572v-78M140 572v-52M156 572v-66"/></g>' +
        '<path d="M76 572h80" stroke="currentColor" stroke-opacity=".7"/>' +
        '<circle cx="528" cy="316" r="7" fill="none" stroke="var(--accent)" stroke-width="1.5"/>' +
        '<circle cx="458" cy="424" r="3" fill="var(--accent)"/>' +
        '<text x="60" y="126">ON CAMPUS / 24H</text>' +
        '<text x="60" y="676">SILK · STEAM · BRAID</text>' +
        '<text x="470" y="676">03</text>'
      );
    },

    steam: function () {
      var steam = "";
      var xs = [206, 260, 314, 368, 422];
      for (var i = 0; i < xs.length; i++) {
        var x = xs[i];
        steam += '<path d="M' + x + ' 470C' + (x - 42) + ' 420 ' + (x + 42) + ' 396 ' + x + ' 344C' + (x - 34) + ' 302 ' + (x + 30) + ' 272 ' + x + ' 226" stroke="currentColor" stroke-opacity="' + (0.5 - i * 0.05).toFixed(2) + '" stroke-width="1.4"/>';
      }
      return (
        '<circle cx="314" cy="386" r="226" stroke="currentColor" stroke-opacity=".13"/>' +
        '<circle cx="314" cy="386" r="186" stroke="currentColor" stroke-opacity=".18" stroke-dasharray="1 10"/>' +
        '<g>' + steam + '</g>' +
        '<path d="M150 512h330c0 88-74 132-165 132S150 600 150 512Z" stroke="currentColor" stroke-opacity=".7"/>' +
        '<path d="M188 512c0 52 56 82 127 82s127-30 127-82" stroke="currentColor" stroke-opacity=".25"/>' +
        '<path d="M232 556c40 26 124 26 164 0" stroke="var(--accent)" stroke-opacity=".9"/>' +
        '<g fill="var(--accent)"><circle cx="466" cy="286" r="4"/><circle cx="498" cy="332" r="2.5"/><circle cx="440" cy="240" r="2"/></g>' +
        '<text x="60" y="126">TREATMENT AS RITUAL</text>' +
        '<text x="60" y="676">BLOCK 11 / ZONE C</text>' +
        '<text x="470" y="676">04</text>'
      );
    },

    blade: function () {
      var ticks = "";
      for (var i = 0; i <= 24; i++) {
        var a = (Math.PI * 2 * i) / 24;
        var r1 = 214, r2 = i % 4 === 0 ? 190 : 200;
        ticks += '<line x1="' + (300 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (356 + Math.sin(a) * r1).toFixed(1) + '" x2="' + (300 + Math.cos(a) * r2).toFixed(1) + '" y2="' + (356 + Math.sin(a) * r2).toFixed(1) + '" stroke="currentColor" stroke-opacity=".3"/>';
      }
      return (
        '<circle cx="300" cy="356" r="242" stroke="currentColor" stroke-opacity=".1"/>' +
        '<g>' + ticks + '</g>' +
        '<g transform="rotate(-24 300 356)">' +
        '<rect x="150" y="298" width="300" height="116" rx="58" stroke="currentColor" stroke-opacity=".7"/>' +
        '<rect x="150" y="298" width="300" height="116" rx="58" stroke="var(--accent)" stroke-opacity=".9" stroke-dasharray="120 380" transform="rotate(6 300 356)"/>' +
        '<path d="M196 356h188" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="3 6"/>' +
        '<path d="M416 330h44v52h-44z" stroke="currentColor" stroke-opacity=".5"/>' +
        '<circle cx="438" cy="356" r="8" fill="var(--accent)" fill-opacity=".25" stroke="var(--accent)"/>' +
        '</g>' +
        '<path d="M300 128v-32M284 112h32" stroke="currentColor" stroke-opacity=".45"/>' +
        '<text x="60" y="126">PRECISION / ALL NIGHT</text>' +
        '<text x="60" y="676">OPEN 24 HOURS</text>' +
        '<text x="470" y="676">05</text>'
      );
    },

    gauge: function () {
      var ticks = "";
      for (var i = 0; i <= 40; i++) {
        var a = Math.PI * (0.78 + (1.44 * i) / 40);
        var r1 = 210, r2 = i % 5 === 0 ? 186 : 198;
        ticks += '<line x1="' + (300 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (380 - Math.sin(a) * r1).toFixed(1) + '" x2="' + (300 + Math.cos(a) * r2).toFixed(1) + '" y2="' + (380 - Math.sin(a) * r2).toFixed(1) + '" stroke="currentColor" stroke-opacity=".35"/>';
      }
      return (
        '<path d="M92 380a208 208 0 0 1 416 0" stroke="currentColor" stroke-opacity=".35"/>' +
        '<path d="M130 380a170 170 0 0 1 340 0" stroke="currentColor" stroke-opacity=".16" stroke-dasharray="2 8"/>' +
        '<g>' + ticks + '</g>' +
        '<path d="M300 380L' + (300 + Math.cos(Math.PI * 0.34) * 150).toFixed(1) + ' ' + (380 - Math.sin(Math.PI * 0.34) * 150).toFixed(1) + '" stroke="var(--accent)" stroke-width="2"/>' +
        '<circle cx="300" cy="380" r="14" fill="none" stroke="currentColor" stroke-opacity=".6"/>' +
        '<circle cx="300" cy="380" r="5" fill="var(--accent)"/>' +
        '<path d="M150 470h300M150 470v18M250 470v18M350 470v18M450 470v18" stroke="currentColor" stroke-opacity=".35"/>' +
        '<path d="M150 540h44l16-30 22 58 18-40 20 12h44l14-24 18 44 20-20h44" stroke="currentColor" stroke-opacity=".55"/>' +
        '<text x="60" y="126">DIAGNOSTIC / 45 MIN</text>' +
        '<text x="60" y="676">AKOBO W RD · IBADAN</text>' +
        '<text x="470" y="676">06</text>'
      );
    },

    brake: function () {
      var holes = "";
      for (var i = 0; i < 12; i++) {
        var a = (Math.PI * 2 * i) / 12;
        holes += '<circle cx="' + (300 + Math.cos(a) * 168).toFixed(1) + '" cy="' + (382 + Math.sin(a) * 168).toFixed(1) + '" r="7" stroke="currentColor" stroke-opacity=".35"/>';
      }
      var bolts = "";
      for (var j = 0; j < 5; j++) {
        var b = (Math.PI * 2 * j) / 5;
        bolts += '<circle cx="' + (300 + Math.cos(b) * 58).toFixed(1) + '" cy="' + (382 + Math.sin(b) * 58).toFixed(1) + '" r="7" stroke="currentColor" stroke-opacity=".4"/>';
      }
      return (
        '<circle cx="300" cy="382" r="226" stroke="currentColor" stroke-opacity=".12"/>' +
        '<circle cx="300" cy="382" r="200" stroke="currentColor" stroke-opacity=".6"/>' +
        '<circle cx="300" cy="382" r="142" stroke="currentColor" stroke-opacity=".3" stroke-dasharray="3 7"/>' +
        '<circle cx="300" cy="382" r="86" stroke="currentColor" stroke-opacity=".45"/>' +
        '<g>' + holes + '</g><g>' + bolts + '</g>' +
        '<path d="M300 382m-200 0a200 200 0 0 1 96-170" stroke="var(--accent)" stroke-width="18" stroke-linecap="round"/>' +
        '<path d="M508 300a215 215 0 0 1 8 96" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="4 6"/>' +
        '<text x="60" y="126">TORQUE / ROAD TEST</text>' +
        '<text x="60" y="676">AGODI · IBADAN</text>' +
        '<text x="470" y="676">07</text>'
      );
    },

    wash: function () {
      var drops = "";
      var coords = [[152, 240], [186, 196], [452, 232], [486, 276], [420, 176]];
      for (var i = 0; i < coords.length; i++) {
        drops += '<path d="M' + coords[i][0] + ' ' + coords[i][1] + 'c-10 14-15 22-15 30a15 15 0 0 0 30 0c0-8-5-16-15-30z" stroke="currentColor" stroke-opacity=".4"/>';
      }
      return (
        '<circle cx="300" cy="360" r="238" stroke="currentColor" stroke-opacity=".1"/>' +
        '<g>' + drops + '</g>' +
        '<path d="M96 470c18-58 58-76 128-82l48-58c12-14 28-22 46-22h96c20 0 38 8 52 24l44 54c52 8 82 34 96 84l4 18H96z" stroke="currentColor" stroke-opacity=".7" stroke-width="1.6"/>' +
        '<path d="M272 388l44-56c6-8 16-12 26-12h84c10 0 18 4 24 12l40 52" stroke="currentColor" stroke-opacity=".35"/>' +
        '<path d="M118 470h452" stroke="currentColor" stroke-opacity=".4"/>' +
        '<circle cx="216" cy="486" r="34" stroke="currentColor" stroke-opacity=".55"/><circle cx="216" cy="486" r="14" stroke="currentColor" stroke-opacity=".3"/>' +
        '<circle cx="474" cy="486" r="34" stroke="currentColor" stroke-opacity=".55"/><circle cx="474" cy="486" r="14" stroke="currentColor" stroke-opacity=".3"/>' +
        '<g stroke="var(--accent)" stroke-opacity=".8"><path d="M120 566c44 18 100 18 144 0M252 596c44 18 100 18 144 0M384 566c30 12 68 12 98 0"/></g>' +
        '<text x="60" y="126">FULL CARE / DUGGE</text>' +
        '<text x="60" y="676">BEHIND MAIN UBA BANK</text>' +
        '<text x="470" y="676">08</text>'
      );
    },

    gown: function () {
      return (
        '<path d="M172 600V210a128 128 0 0 1 256 0v390" stroke="currentColor" stroke-opacity=".2"/>' +
        '<path d="M214 600V224a86 86 0 0 1 172 0v376" stroke="currentColor" stroke-opacity=".12" stroke-dasharray="2 10"/>' +
        '<path d="M300 128v72" stroke="currentColor" stroke-opacity=".35"/>' +
        '<circle cx="300" cy="206" r="30" fill="none" stroke="currentColor" stroke-opacity=".4"/>' +
        '<path d="M262 240l38 32 38-32 18 96-56 70-56-70z" stroke="currentColor" stroke-opacity=".75" stroke-width="1.5"/>' +
        '<path d="M282 336l18 30 18-30M280 400l20 76 20-76" stroke="currentColor" stroke-opacity=".4"/>' +
        '<path d="M244 500c-22 46-22 78-40 106h192c-18-28-18-60-40-106" stroke="currentColor" stroke-opacity=".55"/>' +
        '<path d="M300 430v176M266 470c-12 50-22 92-34 118M334 470c12 50 22 92 34 118" stroke="currentColor" stroke-opacity=".18"/>' +
        '<path d="M236 606h128" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="60" y="126">LOOKBOOK / PIECE 01</text>' +
        '<text x="60" y="676">JUSTICE MALL · LEKKI</text>' +
        '<text x="470" y="676">09</text>'
      );
    },

    fold: function () {
      var hang = "";
      [212, 300, 388].forEach(function (x) {
        hang += '<path d="M' + x + ' 208l-34 46h68z" stroke="currentColor" stroke-opacity=".45"/>' +
          '<path d="M' + x + ' 208v-26" stroke="currentColor" stroke-opacity=".35"/>';
      });
      var stack = "";
      for (var i = 0; i < 4; i++) {
        stack += '<rect x="' + (150 + i * 8) + '" y="' + (500 + i * 34) + '" width="' + (216 - i * 16) + '" height="26" rx="4" stroke="currentColor" stroke-opacity="' + (0.55 - i * 0.1).toFixed(2) + '"/>';
      }
      return (
        '<path d="M96 182h408" stroke="currentColor" stroke-opacity=".55"/>' +
        '<g>' + hang + '</g>' +
        '<path d="M178 254h242l24 190H154z" stroke="currentColor" stroke-opacity=".22" stroke-dasharray="2 8"/>' +
        '<g>' + stack + '</g>' +
        '<path d="M420 500l44-16 8 34-44 16z" stroke="currentColor" stroke-opacity=".5"/>' +
        '<circle cx="424" cy="506" r="3" stroke="currentColor" stroke-opacity=".6"/>' +
        '<path d="M96 640h408" stroke="currentColor" stroke-opacity=".35"/>' +
        '<g stroke="currentColor" stroke-opacity=".28"><path d="M96 632v8M198 632v8M300 632v8M402 632v8M504 632v8"/></g>' +
        '<circle cx="392" cy="300" r="6" fill="var(--accent)"/>' +
        '<text x="60" y="126">RACK / EVERYDAY EDIT</text>' +
        '<text x="60" y="676">EMMA ABIMBOLA COLE</text>' +
        '<text x="470" y="676">10</text>'
      );
    }
  };

  window.ART = {};
  Object.keys(P).forEach(function (key) {
    window.ART[key] = function () {
      return '<svg class="art art--' + key + '" viewBox="0 0 600 750" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line-art plate for this storefront" focusable="false">' + P[key]() + '</svg>';
    };
  });
})();
