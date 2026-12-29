function buildMotion(tl, ad) {
  'use strict';

  var lockup = ad.part(1, 'lockup');
  var price = ad.part(2, 'price');
  var products = [ad.part(2, 'product1'), ad.part(2, 'product2')].filter(Boolean);
  var roundel = ad.part(2, 'roundel');
  var strip = ['strip', 'edge', 'date'].map(function (role) { return ad.part(2, role); });
  var phone = ad.part(3, 'phone');
  var legal = ad.part(3, 'legal');

  tl.set(lockup, {opacity: 0, transformOrigin: '50% 50%'}, 0);
  tl.set(lockup, {opacity: 1, scale: 0.92}, 0.16);
  tl.set(lockup, {scale: 1.04}, 0.24);
  tl.set(lockup, {scale: 1}, 0.32);
  ad.peel(tl, ad.part(1, 'copy'), 0.48, 0.64, false);

  tl.set(price, {scale: 1.48, rotation: -6, transformOrigin: '50% 50%'}, 0);
  tl.set(roundel, {opacity: 0, transformOrigin: '50% 50%'}, 0);
  tl.set(strip, {y: 140}, 0);
  ad.flip(tl, 1, 2, 3.12, 0.56, 0);
  tl.to(price, {scale: 1.3, rotation: 0, duration: 0.06, ease: 'none'}, 3.15);
  tl.to(price, {scale: 1.05, duration: 0.06, ease: 'none'}, 3.21);
  tl.to(price, {scale: 1, duration: 0.06, ease: 'power1.out'}, 3.27);

  tl.set(products, {transformOrigin: '50% 100%'}, 0);
  tl.to(products, {scale: 1.03, duration: 3.04, ease: 'none'}, 3.36);
  tl.to(strip, {y: 0, duration: 0.24, ease: 'power3.out'}, 3.56);
  tl.set(roundel, {opacity: 1, scale: 1.15, rotation: -8}, 3.80);
  tl.set(roundel, {scale: 0.96, rotation: 3}, 3.88);
  tl.set(roundel, {scale: 1, rotation: 0}, 3.96);

  tl.set(phone, {yPercent: 100, transformOrigin: '78% 100%'}, 0);
  tl.set(legal, {opacity: 0}, 0);
  ad.flip(tl, 2, 3, 6.40, 0.56, 0);
  tl.set(products, {scale: 1}, 6.96);
  tl.to(phone, {yPercent: 0, duration: 0.32, ease: 'power2.out'}, 6.88);
  tl.set(legal, {opacity: 1}, 7.20);

  [8.64, 10.24, 11.84].forEach(function (start) {
    tl.set(phone, {scale: 1.06, rotation: 4}, start);
    tl.set(phone, {scale: 1.04, rotation: -3}, start + 0.08);
    tl.set(phone, {scale: 1, rotation: 1.5}, start + 0.16);
    tl.set(phone, {rotation: 0}, start + 0.24);
  });

  tl.to({}, {inherit: false, duration: 0.08, ease: 'none'}, 12.16);
  return [0.96, 3.96, 7.20];
}

(function () {
  'use strict';

  var booted = false;
  var width = 320;
  var height = 480;

  function populate(tl, stage) {
    function element(cls, parent) {
      var node = document.createElement('span');
      node.className = cls;
      parent.appendChild(node);
      return node;
    }

    var frames = {};
    var marks = stage.querySelector('.marks');

    Array.prototype.forEach.call(stage.querySelectorAll('[data-frame]'), function (node) {
      var n = Number(node.dataset.frame);
      frames[n] = node;
      node.style.zIndex = String(n);
    });

    function part(n, role) {
      var parent = marks && (role === 'logo' || role === 'lockup') ? marks : frames[n];
      return parent.querySelector('[data-role="' + role + '"]');
    }

    function brand(tl, from, to, at, duration) {
      var boxes = JSON.parse(frames[to].dataset.marks);
      ['logo', 'lockup'].forEach(function (role) {
        var p = part(from, role);
        var b = boxes[role];
        var box = {left:b[0], top:b[1], width:b[2], height:b[3]};
        if (duration) tl.to(p, Object.assign(box, {duration:duration, ease:'power2.inOut'}), at);
        else tl.set(p, box, at);
      });
    }

    var settings = {"width":320,"height":480,"step":0.08,"pace":0.06,"smooth":true,"extent":1200,"lap":1.5,"flip":{"degrees":9,"origin":[0,480],"sheetLeft":-44,"sheetBottom":560,"times":[0,0.56],"bottomGeneric":[-20.5,403.5],"bottomWeekly":[-37,387],"ease":[0.38,5]},"sticker":{"degrees":37,"lap":1.5,"seam":3,"layLong":{"curl":0.092,"poses":[0.08,0.234,0.326,0.418,0.51,0.603,0.784,1.45]},"layShort":{"curl":0.055,"poses":[0.05,0.18,0.275,0.37,0.463,0.557,0.817]},"pull":{"curl":0.092,"poses":[0.222,0.314,0.406,0.498,0.59,0.727,1]},"layFilter":"brightness(0) invert(1) brightness(.8648) sepia(.1226)","pullFilter":"brightness(0) invert(1) brightness(.9485) sepia(.084)","ghost":0.11,"shadow":"1px 2px 3px rgba(34,28,27,.32)"},"back":"#f5f3ef","ghost":0.13,"shadow":"0px 1px 3px rgba(34,28,27,.3)","tearWeekly":[4.5,6,6,7,7,3.5,4.5,4,6,6,7,7,7,6,6,5,5.5,2.5,6,4,2.5,1,2,2,2,2,3,2,0,1.5,1.5,1.5,1,0,2.5,1,2,4,4,2.5,3,1,1,3.5,4,3.5,5,4.5,4,4,4,3.5,3.5,4.5,3.5,5,5,6,7,6.5,5.5,7,6,6,5,6.5,5,5.5,7,7,6.5,5,5.5,1,5,5.5,7,5.5,5,5.5,7,7,5.5,4,5,3.5,0,0,0.5,2,1,0],"tearGeneric":[208.5,206.5,208.0,209.0,207.0,207.5,208.5,206.5,208.0,207.0,208.5,207.5,209.0,209.5,211.0,212.0,211.5,212.0,212.0,212.5,214.0,214.5,215.0,216.5,217.0,216.0,215.0,213.5,213.0,212.5,212.5,210.0,208.5,209.5,210.0,209.5,210.5,211.0,210.5,210.0,210.0,210.0,209.5,210.0,208.0,206.5,206.5,207.0,206.5,206.5,207.0,206.5,207.0,206.0,206.5,204.5,204.0,202.5,201.0,200.0,200.5,200.0,201.0,200.0,198.0,195.5,194.0,192.0,190.0,189.0,188.0,187.0,185.0,184.0,184.0,184.5,185.5,185.5,185.0,186.5,186.0,187.0,187.5,186.5,187.0,187.5,189.0,188.0,187.5,188.5,189.0,188.0]};

    function px(value) {
      return String(Math.round(value * 1000) / 1000) + 'px';
    }

    function duplicate(piece, parent) {
      var copy = piece.cloneNode(false);
      copy.removeAttribute('data-role');
      copy.removeAttribute('id');
      parent.appendChild(copy);
      return copy;
    }

    // The moving carrier supplies the translation; the clipped inner face holds
    // the fixed reflection matrix. Coordinates before reflection are stage pixels.
    function paperTurn(tl, face, host, origin, degrees, behind, stops, paintBack) {
      var radians = degrees * Math.PI / 180;
      var nx = Math.cos(radians), ny = Math.sin(radians);
      var c = origin[0] * nx + origin[1] * ny;
      var L = settings.extent;
      var back = element('paper-back', host);
      var move = element('paper-move', back);
      var mirror = element('paper-mirror', move);
      back.setAttribute('aria-hidden', 'true');
      move.style.filter = 'drop-shadow(' + settings.shadow + ')';
      move.style.transformOrigin = origin[0] + 'px ' + origin[1] + 'px';
      mirror.style.transform = 'matrix(' + [1-2*nx*nx, -2*nx*ny, -2*nx*ny,
        1-2*ny*ny, 2*c*nx, 2*c*ny].join(',') + ')';
      paintBack(mirror);

      function clip(s, passed) {
        var x = origin[0] + s*nx, y = origin[1] + s*ny;
        var ax = x + L*ny, ay = y - L*nx, bx = x - L*ny, by = y + L*nx;
        var dx = (passed ? -L : L)*nx, dy = (passed ? -L : L)*ny;
        return 'polygon(' + [[ax,ay],[bx,by],[bx+dx,by+dy],[ax+dx,ay+dy]].map(function (p) {
          return px(p[0]) + ' ' + px(p[1]);
        }).join(',') + ')';
      }

      var first = stops[0], last = stops[stops.length-1];
      tl.set(back, {display:'block'}, first.at);
      tl.set(face, {clipPath:clip(first.s, behind)}, first.at);
      tl.set(mirror, {clipPath:clip(first.s + settings.lap, true)}, first.at);
      tl.set(move, {x:2*first.s*nx, y:2*first.s*ny, scale:1}, first.at);
      for (var i = 1; i < stops.length; i++) {
        var prev = stops[i-1], next = stops[i];
        var spec = {duration:next.at-prev.at, ease:next.ease || 'none'};
        tl.to(face, Object.assign({clipPath:clip(next.s, behind)}, spec), prev.at);
        tl.to(mirror, Object.assign({clipPath:clip(next.s + settings.lap, true)}, spec), prev.at);
        tl.to(move, Object.assign({x:2*next.s*nx, y:2*next.s*ny}, spec), prev.at);
      }
      tl.set(back, {display:'none'}, last.at);
      tl.set([mirror,face], {clipPath:'none'}, last.at);
      tl.set(move, {x:0,y:0,scale:1}, last.at);
      return back;
    }

    var cap;

    function flip(tl, from, to, at, duration, top) {
      var f = settings.flip, old = frames[from], incoming = frames[to];
      if (top > 0 && !cap) {
        cap = element('paper-cap', stage);
        cap.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:10';
        cap.setAttribute('aria-hidden', 'true');
        duplicate(part(1,'header'), cap);
        duplicate(part(1,'edge'), cap);
      }
      var host = element('surface', stage);
      var xb = top ? f.bottomGeneric : f.bottomWeekly;
      var normalX = Math.cos(f.degrees * Math.PI / 180);
      var rate = settings.pace / settings.step;
      var stops = f.times.map(function (time, i) {
        return {at:at + time * rate, s:xb[i] * normalX};
      });
      function turnEase(p) {
        return f.ease[0] * p + (1 - f.ease[0]) * Math.pow(p, f.ease[1]);
      }
      stops[stops.length - 1].ease = turnEase;
      tl.set(incoming, {visibility:'visible',opacity:1}, at);
      paperTurn(tl, incoming, host, f.origin, f.degrees, true, stops, function (mirror) {
        var sheet = element('paper-fill', mirror);
        var sheetWidth = width - f.sheetLeft;
        sheet.style.inset = 'initial';
        sheet.style.left = px(f.sheetLeft);
        sheet.style.top = '0px';
        sheet.style.width = px(sheetWidth);
        sheet.style.height = px(f.sheetBottom);
        sheet.style.background = settings.back;
        var tear = top ? settings.tearGeneric : settings.tearWeekly;
        var outline = tear.map(function (y, i) { return px(i * 4) + ' ' + px(y); });
        outline.push(px(sheetWidth) + ' ' + px(f.sheetBottom), '0px ' + px(f.sheetBottom));
        sheet.style.clipPath = 'polygon(' + outline.join(',') + ')';
        var print = element('paper-ghost', sheet);
        print.style.left = px(-f.sheetLeft);
        print.style.top = '0px';
        print.style.width = px(width);
        print.style.height = px(height);
        print.style.opacity = String(settings.ghost);
        Array.prototype.forEach.call(old.querySelectorAll('[data-role]'), function (original) {
          var role = original.dataset.role;
          if (['ground', 'header', 'page', 'edge'].indexOf(role) !== -1) return;
          var copy = duplicate(original, print);
          copy.style.transform = '';
          copy.style.opacity = '';
          copy.style.visibility = '';
          if (role === 'photo' || role === 'front') {
            copy.style.transformOrigin = (160-parseFloat(original.style.left)) + 'px ' +
              (360-parseFloat(original.style.top)) + 'px';
            copy.style.transform = 'scale(1.03)';
          } else if (role === 'product1' || role === 'product2') {
            copy.style.transformOrigin = '50% 100%';
            copy.style.transform = 'scale(1.03)';
          }
        });
      });
      tl.set(old, {visibility:'hidden',opacity:0}, at + duration * rate);
    }

    function curlSticker(tl, piece, face, at, duration, pull) {
      var spec = settings.sticker;
      var travel = pull ? spec.pull : (Math.round(duration / settings.step) === 8 ? spec.layLong : spec.layShort);
      var radians = spec.degrees * Math.PI / 180;
      var nx = Math.cos(radians), ny = Math.sin(radians);
      var left = parseFloat(piece.style.left), top = parseFloat(piece.style.top);
      var origin = left * nx + top * ny;
      var diagonal = parseFloat(piece.style.width) * nx + parseFloat(piece.style.height) * ny;
      var radius = travel.curl * diagonal;
      var extent = settings.extent;
      var host = face.parentNode;
      var back = element('paper-back', host);
      host.insertBefore(back, face.nextSibling);
      back.setAttribute('aria-hidden', 'true');
      back.style.filter = 'drop-shadow(' + spec.shadow + ')';

      function strip(edge, other) {
        var ax = left + edge * nx, ay = top + edge * ny;
        var bx = left + other * nx, by = top + other * ny;
        var dx = extent * ny, dy = -extent * nx;
        return 'polygon(' + [[ax+dx,ay+dy],[ax-dx,ay-dy],[bx-dx,by-dy],[bx+dx,by+dy]]
          .map(function (p) { return px(p[0]) + ' ' + px(p[1]); }).join(',') + ')';
      }

      // Source depth and visible distance are measured in radii from the crease.
      function band(start, end, distance, slope, outerLap, innerLap) {
        var move = element('paper-move', back);
        var mirror = element('paper-mirror', move);
        var stretch = 1 + slope;
        var offset = stretch * origin + radius * (distance - slope * start);
        mirror.style.transform = 'matrix(' + [1-stretch*nx*nx, -stretch*nx*ny,
          -stretch*nx*ny, 1-stretch*ny*ny, offset*nx, offset*ny].join(',') + ')';
        var shape = duplicate(piece, mirror);
        shape.style.filter = pull ? spec.pullFilter : spec.layFilter;
        shape.style.opacity = '1';
        shape.style.visibility = 'visible';
        shape.style.transform = 'none';
        if (pull) {
          var ink = duplicate(piece, mirror);
          ink.style.filter = 'grayscale(1)';
          ink.style.opacity = String(spec.ghost);
        }
        return {move:move, mirror:mirror, stretch:stretch,
          near:start*radius-innerLap, far:end === null ? extent : end*radius+outerLap};
      }

      var slopeA = 0.1915 / (1.2 - 0.5708), slopeB = (1 - 0.1915) / (2.1416 - 1.2);
      var bands = [
        band(0.5708, 1.2, 0, slopeA, spec.seam / slopeA, 5),
        band(1.2, 2.1416, 0.1915, slopeB, spec.seam / slopeB, 0),
        band(2.1416, null, 1, 1, 0, 0)
      ];
      if (!pull) tl.set(face, {opacity:0}, 0);
      tl.set(face, {opacity:1}, at);
      tl.set(back, {display:'block'}, at);
      function key(fraction, start, span) {
        var s = fraction * diagonal;
        function place(target, values) {
          if (span === 0) tl.set(target, values, start);
          else tl.to(target, Object.assign(values, {duration:span, ease:'none'}), start);
        }
        place(face, {clipPath:strip(s, pull ? s+extent : s-extent)});
        bands.forEach(function (b) {
          place(b.mirror, {clipPath:strip(s-b.near, s-b.far)});
          place(b.move, {x:b.stretch*s*nx, y:b.stretch*s*ny});
        });
      }

      key(0, at, 0);
      var previous = at;
      travel.poses.forEach(function (fraction, i) {
        var target = at + (i + 0.5) * settings.pace;
        key(fraction, previous, target - previous);
        previous = target;
      });
      var end = at + Math.round(duration / settings.step) * settings.pace;
      if (travel.poses[travel.poses.length - 1] < 1.45) {
        key(1.45, previous, end - previous);
      }
      tl.set(back, {display:'none'}, end);
      tl.set(face, {clipPath:'none', opacity:pull ? 0 : 1}, end);
      bands.forEach(function (b) {
        tl.set(b.mirror, {clipPath:'none'}, end);
        tl.set(b.move, {x:0, y:0}, end);
      });
    }

    function peel(tl, piece, at, duration, pull) {
      var face = piece.parentNode;
      if (face.className !== 'paper-face') {
        var parent = face;
        face = element('paper-face', parent);
        parent.insertBefore(face, piece);
        face.appendChild(piece);
      }
      curlSticker(tl, piece, face, at, duration, pull);
    }

    function drop(tl, from, to, at) {
      var outgoing = frames[from], incoming = frames[to];
      var layer = element('red-cover', stage);
      var red = element('paper-face', layer);
      duplicate(part(to,'ground'), red);
      duplicate(part(to,'header'), red);
      var edge = duplicate(part(from,'edge'), layer);
      var header = part(from,'header');
      var mask = header.style.maskImage || header.style.webkitMaskImage ||
        (header.style.mask || header.style.webkitMask || '').split(')')[0] + ')';
      var masks = 'linear-gradient(#000,#000) 0 0/100% 480px no-repeat,' + mask +
        ' 0 0/' + header.style.width + ' ' + header.style.height + ' no-repeat';
      red.style.webkitMask = masks;
      red.style.mask = masks;
      function boundary(y) { return '0px ' + (y - height + 2) + 'px, 0px ' + y + 'px'; }
      tl.set(cap, {display:'none'}, at);
      tl.set(layer, {display:'block'}, at);
      tl.set(red, {maskPosition:boundary(234), webkitMaskPosition:boundary(234)}, at);
      tl.set(edge, {y:234}, at);
      tl.set(red, {maskPosition:boundary(297), webkitMaskPosition:boundary(297)}, at+0.08);
      tl.set(edge, {y:297}, at+0.08);
      tl.set(layer, {display:'none'}, at+0.16);
      tl.set(edge, {y:0}, at+0.16);
      tl.set(outgoing, {visibility:'hidden',opacity:0}, at+0.16);
      tl.set(incoming, {visibility:'visible',opacity:1}, at+0.16);
    }

    var motion = window.gsap.timeline({paused:true, repeat:0, defaults:{force3D:false}});
    buildMotion(motion, {frame:function (n) {return frames[n];}, part:part, flip:flip,
      brand:brand, peel:peel, drop:drop});
    var count = Math.round(motion.duration() / 0.08);
    var length = count * 0.08;
    function onTwos(p) {
      return p >= 1 ? 1 : (Math.min(count-1, Math.floor(p*count + 1e-9)) + 0.5) / count;
    }
    tl.to(motion, {inherit:false, time:length, duration:length, ease:settings.smooth ? 'none' : onTwos}, 0);

  }

  function boot() {
    if (booted) return;
    var stage = document.getElementById('stage');
    if (!stage) return;
    booted = true;
    document.removeEventListener('DOMContentLoaded', boot);
    window.removeEventListener('load', boot);

    function fit() {
      var scale = Math.min(window.innerWidth / width, window.innerHeight / height);
      stage.style.left = (window.innerWidth - width * scale) / 2 + 'px';
      stage.style.top = (window.innerHeight - height * scale) / 2 + 'px';
      stage.style.transform = 'scale(' + scale + ')';
    }

    fit();
    window.addEventListener('resize', fit);
    document.addEventListener('click', function () {
      if (window.ExitApi && typeof window.ExitApi.exit === 'function') window.ExitApi.exit();
    }, false);
    document.documentElement.style.cursor = 'pointer';

    var tl;
    var started = false;
    var canPlay = document.readyState === 'complete';
    var firstPage = stage.innerHTML;
    var safetyTimer;
    var retryTimer;

    function clearWaits() {
      window.removeEventListener('load', ready);
      window.clearTimeout(safetyTimer);
      window.clearInterval(retryTimer);
    }

    function fallback(error) {
      clearWaits();
      if (error) {
        console.error(error);
        if (tl) tl.kill();
        stage.innerHTML = firstPage;
        window.master = undefined;
      }
      stage.classList.remove('opening');
      firstPage = null;
    }

    function ready() {
      canPlay = true;
      if (!tl || started) return;
      started = true;
      clearWaits();
      try {
        stage.classList.remove('opening');
        tl.play(0);
        firstPage = null;
      } catch (error) {
        fallback(error);
      }
    }

    function build() {
      window.clearInterval(retryTimer);
      try {
        tl = window.gsap.timeline({paused: true, repeat: 0, defaults: {force3D: false}});
        populate(tl, stage);
        window.master = tl;
      } catch (error) {
        fallback(error);
        return;
      }
      if (canPlay || document.readyState === 'complete') ready();
    }

    if (!canPlay) {
      window.addEventListener('load', ready);
      safetyTimer = window.setTimeout(ready, 1500);
    }
    if (window.gsap) {
      build();
    } else {
      var deadline = Date.now() + 3000;
      retryTimer = window.setInterval(function () {
        if (window.gsap) build();
        else if (Date.now() >= deadline) fallback();
      }, 100);
    }
  }

  document.addEventListener('DOMContentLoaded', boot);
  window.addEventListener('load', boot);
  boot();
})();
