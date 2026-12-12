/* Reusable velocity-time graph for PHYS 215 kinematics lessons.
   Area under a bar = displacement, total area / total time = average velocity,
   so the component keeps that relationship visible instead of restating it. */

var VGraph = (function () {
  var NS = "http://www.w3.org/2000/svg";

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* px per hour across, px per mph up */
  function mapper(svg, o) {
    var ox = o.ox,
      oy = o.oy,
      sv = o.sv,
      st = o.st;
    return {
      ox: ox,
      oy: oy,
      sv: sv,
      st: st,
      V: function (v) {
        return oy - v * sv;
      },
      T: function (t) {
        return ox + t * st;
      },
    };
  }

  function frame(svg, m, o) {
    var g = el("g", {});
    var L = m.T(o.tMin),
      R = m.T(o.tMax),
      B = m.V(0),
      Top = m.V(o.vMax);

    for (var v = 0; v <= o.vMax + 1e-9; v += o.vStep) {
      g.appendChild(
        el("line", {
          x1: L,
          y1: m.V(v),
          x2: R,
          y2: m.V(v),
          stroke: v === 0 ? "#b9b2a7" : "#eeebe3",
          "stroke-width": v === 0 ? 1.4 : 1,
        }),
      );
      var tv = el("text", {
        x: L - 8,
        y: m.V(v) + 4,
        "text-anchor": "end",
        "font-size": "11",
        fill: "#8a8578",
        "font-family": "monospace",
      });
      tv.textContent = String(v);
      g.appendChild(tv);
    }

    for (var t = o.tMin; t <= o.tMax + 1e-9; t += o.tStep) {
      g.appendChild(
        el("line", {
          x1: m.T(t),
          y1: Top,
          x2: m.T(t),
          y2: B,
          stroke: "#eeebe3",
          "stroke-width": 1,
        }),
      );
      var tt = el("text", {
        x: m.T(t),
        y: B + 16,
        "text-anchor": "middle",
        "font-size": "11",
        fill: "#8a8578",
        "font-family": "monospace",
      });
      tt.textContent = String(t);
      g.appendChild(tt);
    }

    var av = el("text", {
      x: L - 8,
      y: Top - 10,
      "text-anchor": "end",
      "font-size": "12",
      fill: "#6b6b6b",
      "font-family": "monospace",
    });
    av.textContent = "v (mi/h)";
    g.appendChild(av);

    var at = el("text", {
      x: R + 10,
      y: B + 4,
      "font-size": "12",
      fill: "#6b6b6b",
      "font-family": "monospace",
    });
    at.textContent = "t (h)";
    g.appendChild(at);

    svg.appendChild(g);
  }

  /* constant-velocity bar. areaLabel is drawn inside, it is the displacement. */
  function bar(svg, m, t0, t1, v, color, areaLabel, o) {
    o = o || {};
    var x = m.T(t0),
      w = m.T(t1) - m.T(t0),
      y = m.V(v),
      h = m.V(0) - m.V(v);
    svg.appendChild(
      el("rect", {
        x: x,
        y: y,
        width: w,
        height: h,
        fill: color,
        "fill-opacity": o.opacity || 0.3,
        stroke: color,
        "stroke-width": 2,
      }),
    );
    svg.appendChild(
      el("line", {
        x1: x,
        y1: y,
        x2: x + w,
        y2: y,
        stroke: color,
        "stroke-width": 3,
      }),
    );
    if (areaLabel) {
      var a = el("text", {
        x: x + w / 2,
        y: m.V(0) - 10,
        "text-anchor": "middle",
        "font-size": "13",
        fill: color,
        "font-family": "monospace",
      });
      a.textContent = areaLabel;
      svg.appendChild(a);
    }
    return { x: x, w: w, y: y, h: h };
  }

  /* dashed level line, used for the average velocity */
  function level(svg, m, v, color, lab, o) {
    o = o || {};
    svg.appendChild(
      el("line", {
        x1: m.T(o.tMin == null ? 0 : o.tMin),
        y1: m.V(v),
        x2: m.T(o.tMax == null ? 0 : o.tMax),
        y2: m.V(v),
        stroke: color,
        "stroke-width": 2.4,
        "stroke-dasharray": "8 5",
      }),
    );
    if (lab) {
      var n = el("text", {
        x: m.T(o.labT == null ? 0 : o.labT),
        y: m.V(v) - 8,
        "font-size": 13,
        fill: color,
        "font-family": "monospace",
        "font-weight": "bold",
      });
      n.textContent = lab;
      svg.appendChild(n);
    }
  }

  function label(svg, m, t, v, str, o) {
    o = o || {};
    var n = el("text", {
      x: m.T(t) + (o.dx || 0),
      y: m.V(v) + (o.dy || 0),
      "font-size": o.size || 13,
      fill: o.color || "#1a1a1a",
      "font-family": "monospace",
      "text-anchor": o.anchor || "middle",
    });
    n.textContent = str;
    svg.appendChild(n);
    return n;
  }

  return { mapper: mapper, frame: frame, bar: bar, level: level, label: label, el: el };
})();