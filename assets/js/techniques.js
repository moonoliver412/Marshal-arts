/* ============================================================
   Kaizen Martial Arts Academy — techniques.js
   The animated technique-breakdown engine. Pure data + maths +
   one rAF timeline. No dependencies.

   A technique is a list of pose keyframes. Each pose is a set of
   absolute joint angles (degrees). The renderer runs forward
   kinematics from the hip outward to place every joint, then
   emits SVG. The player interpolates poses over time.

   Angle convention — segVec(len, a):
     a = 0   → segment points straight DOWN  (+y)
     a = 90  → points FORWARD (+x), the way the figure faces
     a = 180 → points UP
   Limb angles are absolute (world frame), so keyframes lerp
   cleanly with no gimbal surprises.
   ============================================================ */
(function () {
  'use strict';

  var D2R = Math.PI / 180;
  var SEG = { spine: 78, neck: 13, head: 15, uArm: 34, fArm: 30, thigh: 52, shin: 48, foot: 17 };
  var VIEW_W = 400, VIEW_H = 360, FLOOR_Y = 322;
  var reduceMotion = !!(window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- vector helpers ---------- */
  function seg(len, a) { return { x: len * Math.sin(a * D2R), y: len * Math.cos(a * D2R) }; }
  function add(a, b) { return { x: a.x + b.x, y: a.y + b.y }; }
  function rot(v, deg) {
    var r = deg * D2R, c = Math.cos(r), s = Math.sin(r);
    return { x: v.x * c - v.y * s, y: v.x * s + v.y * c };
  }
  function n2(v) { return Math.round(v * 100) / 100; }

  /* ---------- forward kinematics ----------
     Builds every joint from the hip root outward. Moving the hip
     (rootX/rootY) propagates to the whole figure — so stance
     height is just data. */
  function computeSkeleton(root, p) {
    var lean = p.torsoLean || 0;
    var hip = { x: root.x + (p.rootX || 0), y: root.y + (p.rootY || 0) };

    var shoulderMid = add(hip, rot({ x: 0, y: -SEG.spine }, lean));
    shoulderMid.x += (p.hipRotation || 0) * 0.34;          // hip torque, faked in 2D
    var neck = add(shoulderMid, rot({ x: 0, y: -SEG.neck }, lean));
    var head = add(neck, rot({ x: 0, y: -SEG.head * 1.05 }, lean));

    var lShoulder = { x: shoulderMid.x + 5, y: shoulderMid.y + 1 };   // lead (front)
    var rShoulder = { x: shoulderMid.x - 6, y: shoulderMid.y - 1 };   // rear (power)
    var lElbow = add(lShoulder, seg(SEG.uArm, p.lShoulderAngle));
    var lWrist = add(lElbow, seg(SEG.fArm, p.lElbowAngle));
    var rElbow = add(rShoulder, seg(SEG.uArm, p.rShoulderAngle));
    var rWrist = add(rElbow, seg(SEG.fArm, p.rElbowAngle));

    var lHipJ = { x: hip.x + 5, y: hip.y };                          // lead leg
    var rHipJ = { x: hip.x - 5, y: hip.y };                          // rear leg
    var lKnee = add(lHipJ, seg(SEG.thigh, p.lHipAngle));
    var lFoot = add(lKnee, seg(SEG.shin, p.lKneeAngle));
    var rKnee = add(rHipJ, seg(SEG.thigh, p.rHipAngle));
    var rFoot = add(rKnee, seg(SEG.shin, p.rKneeAngle));

    return {
      hip: hip, shoulderMid: shoulderMid, neck: neck, head: head,
      lShoulder: lShoulder, rShoulder: rShoulder,
      lElbow: lElbow, rElbow: rElbow, lWrist: lWrist, rWrist: rWrist,
      lHipJ: lHipJ, rHipJ: rHipJ, lKnee: lKnee, rKnee: rKnee,
      lFoot: lFoot, rFoot: rFoot
    };
  }

  /* ---------- SVG emit ---------- */
  function line(a, b, w) {
    return '<line x1="' + n2(a.x) + '" y1="' + n2(a.y) + '" x2="' + n2(b.x) +
      '" y2="' + n2(b.y) + '" stroke="currentColor" stroke-width="' + w +
      '" stroke-linecap="round"/>';
  }
  function dot(p, r) {
    return '<circle cx="' + n2(p.x) + '" cy="' + n2(p.y) + '" r="' + r + '" fill="currentColor"/>';
  }
  // foot: a short segment from the ankle, pointing the way the figure faces
  function footMark(ankle, kneeAngle) {
    var toe = add(ankle, seg(SEG.foot, kneeAngle + 78));
    return line(ankle, toe, 6.5);
  }
  // impact starburst — pure SVG, scaled + faded by the player
  function burst(p, alpha) {
    if (alpha <= 0) return '';
    var spikes = 9, out = 26 * (0.55 + alpha * 0.7), inr = out * 0.42, pts = [];
    for (var i = 0; i < spikes * 2; i++) {
      var r = (i % 2 === 0) ? out : inr;
      var a = (Math.PI / spikes) * i - Math.PI / 2;
      pts.push(n2(p.x + r * Math.cos(a)) + ',' + n2(p.y + r * Math.sin(a)));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="currentColor" opacity="' +
      n2(alpha * 0.9) + '"/>' +
      '<circle cx="' + n2(p.x) + '" cy="' + n2(p.y) + '" r="' + n2(out * 1.25) +
      '" fill="none" stroke="currentColor" stroke-width="2" opacity="' + n2(alpha * 0.5) + '"/>';
  }
  // motion trail — fading echoes of the action joint
  function trail(points) {
    var s = '';
    for (var i = 0; i < points.length; i++) {
      var pt = points[i], a = (i + 1) / points.length;
      s += '<circle cx="' + n2(pt.x) + '" cy="' + n2(pt.y) + '" r="' + n2(3 + a * 4) +
        '" fill="currentColor" opacity="' + n2(a * 0.28) + '"/>';
    }
    return s;
  }

  function drawFigure(s, opts) {
    opts = opts || {};
    var w = 7;
    var footX = (s.lFoot.x + s.rFoot.x) / 2;
    var svg = '';

    // grounding shadow
    svg += '<ellipse cx="' + n2(footX) + '" cy="' + FLOOR_Y + '" rx="52" ry="8" ' +
      'fill="currentColor" opacity="0.12"/>';

    // rear limbs — dimmed for depth
    svg += '<g opacity="0.5">' +
      line(s.rHipJ, s.rKnee, w) + line(s.rKnee, s.rFoot, w) + footMark(s.rFoot, 0) +
      line(s.rShoulder, s.rElbow, w) + line(s.rElbow, s.rWrist, w) +
      '<circle cx="' + n2(s.rWrist.x) + '" cy="' + n2(s.rWrist.y) + '" r="6" fill="currentColor"/>' +
      '</g>';

    // motion trail sits behind the front limbs
    if (opts.trail && opts.trail.length) svg += trail(opts.trail);

    // torso + head
    svg += line(s.hip, s.shoulderMid, w + 1) + line(s.shoulderMid, s.neck, w);
    svg += '<circle cx="' + n2(s.head.x) + '" cy="' + n2(s.head.y) + '" r="' + SEG.head +
      '" fill="none" stroke="currentColor" stroke-width="6.5"/>';
    // belt knot
    svg += dot(s.hip, 5.5);

    // front limbs — full strength
    svg += line(s.lHipJ, s.lKnee, w) + line(s.lKnee, s.lFoot, w) + footMark(s.lFoot, 0);
    svg += line(s.lShoulder, s.lElbow, w) + line(s.lElbow, s.lWrist, w);
    svg += dot(s.lElbow, 3) + dot(s.lKnee, 3) + dot(s.rKnee, 3);
    svg += '<circle cx="' + n2(s.lWrist.x) + '" cy="' + n2(s.lWrist.y) + '" r="6.5" fill="currentColor"/>';

    // impact flash
    if (opts.impact) svg += burst(opts.impact.at, opts.impact.alpha);

    // numbered hotspot markers
    if (opts.hotspots) {
      for (var i = 0; i < opts.hotspots.length; i++) {
        var h = opts.hotspots[i], pt = s[h.at];
        if (!pt) continue;
        svg += '<g class="kz-hot">' +
          '<circle class="kz-hot-dot" cx="' + n2(pt.x) + '" cy="' + n2(pt.y) + '" r="13"/>' +
          '<text class="kz-hot-num" x="' + n2(pt.x) + '" y="' + n2(pt.y + 4.5) +
          '" text-anchor="middle">' + (i + 1) + '</text></g>';
      }
    }
    return svg;
  }

  /* ---------- easing ---------- */
  var EASE = {
    'none': function (u) { return u; },
    'linear': function (u) { return u; },
    'power2.in': function (u) { return u * u; },
    'power2.out': function (u) { return 1 - (1 - u) * (1 - u); },
    'power2.inOut': function (u) { return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; },
    'power3.out': function (u) { return 1 - Math.pow(1 - u, 3); },
    // marshalSnap — a small overshoot then settle
    'martialSnap': function (u) { var c = 1.7; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); },
    // powerBurst — explosive start, long settle
    'powerBurst': function (u) { return u === 1 ? 1 : 1 - Math.pow(2, -9 * u); }
  };
  function ease(name) { return EASE[name] || EASE.none; }

  /* ---------- pose interpolation ---------- */
  var POSE_KEYS = ['torsoLean', 'hipRotation', 'lShoulderAngle', 'lElbowAngle',
    'rShoulderAngle', 'rElbowAngle', 'lHipAngle', 'lKneeAngle', 'rHipAngle',
    'rKneeAngle', 'rootX', 'rootY'];

  function lerpPose(a, b, u) {
    var out = {};
    for (var i = 0; i < POSE_KEYS.length; i++) {
      var k = POSE_KEYS[i], av = a[k] || 0, bv = b[k] || 0;
      out[k] = av + (bv - av) * u;
    }
    return out;
  }
  // pose at normalised time t (0–1) across a technique's keyframes
  function poseAt(tech, t) {
    var kf = tech.keyframes;
    if (t <= kf[0].t) return kf[0].pose;
    if (t >= kf[kf.length - 1].t) return kf[kf.length - 1].pose;
    for (var i = 1; i < kf.length; i++) {
      if (t <= kf[i].t) {
        var span = kf[i].t - kf[i - 1].t || 1;
        var u = ease(kf[i].easing)((t - kf[i - 1].t) / span);
        return lerpPose(kf[i - 1].pose, kf[i].pose, u);
      }
    }
    return kf[kf.length - 1].pose;
  }
  // impact { at:point, alpha } active near a showImpact keyframe
  function impactAt(tech, t, skel) {
    var best = null;
    for (var i = 0; i < tech.keyframes.length; i++) {
      var kf = tech.keyframes[i];
      if (!kf.showImpact) continue;
      var dt = (t - kf.t) * tech.duration;       // ms since the strike landed
      if (dt < 0 || dt > 260) continue;
      var alpha = 1 - dt / 260;
      if (!best || alpha > best.alpha) {
        best = { at: skel[kf.impactJoint] || skel.rWrist, alpha: alpha };
      }
    }
    return best;
  }

  /* ============================================================
     Player — drives one figure on one <svg> stage
     ============================================================ */
  function Player(host, tech, opts) {
    opts = opts || {};
    this.host = host;
    this.tech = tech;
    this.root = { x: VIEW_W / 2 - 22, y: 226 };
    this.showHotspots = !!opts.hotspots;
    this.playing = false;
    this.raf = 0;
    this.start = 0;
    this.trailPts = [];
    this._build();
    if (reduceMotion) {
      this.renderStatic();
    } else {
      this.play();
    }
  }
  Player.prototype._build = function () {
    this.host.innerHTML =
      '<svg class="kz-figure" viewBox="0 0 ' + VIEW_W + ' ' + VIEW_H + '" ' +
      'role="img" aria-label="Animated breakdown of ' + this.tech.name + '">' +
      '<title>' + this.tech.name + ' — ' + this.tech.translation + '</title>' +
      '<desc>A stick-figure martial-arts breakdown of the ' + this.tech.name + ' technique.</desc>' +
      '<line x1="40" y1="' + FLOOR_Y + '" x2="' + (VIEW_W - 40) + '" y2="' + FLOOR_Y +
      '" stroke="currentColor" stroke-width="1.5" opacity="0.16"/>' +
      '<g class="kz-frame"></g></svg>';
    this.frame = this.host.querySelector('.kz-frame');
  };
  Player.prototype._render = function (t) {
    var pose = poseAt(this.tech, t);
    var skel = computeSkeleton(this.root, pose);
    var opts = { hotspots: this.showHotspots ? this.tech.hotspots : null };
    opts.impact = impactAt(this.tech, t, skel);
    if (this.tech.actionJoint && !reduceMotion) {
      this.trailPts.push({ x: skel[this.tech.actionJoint].x, y: skel[this.tech.actionJoint].y });
      if (this.trailPts.length > 7) this.trailPts.shift();
      opts.trail = this.trailPts.slice(0, -1);
    }
    this.frame.innerHTML = drawFigure(skel, opts);
  };
  Player.prototype.renderStatic = function () {
    // a representative "power" pose — the first strike, or mid-cycle
    var t = 0.5;
    for (var i = 0; i < this.tech.keyframes.length; i++) {
      if (this.tech.keyframes[i].showImpact) { t = this.tech.keyframes[i].t; break; }
    }
    this.trailPts = [];
    this._render(t);
  };
  Player.prototype.play = function () {
    if (this.playing || reduceMotion) return;
    this.playing = true;
    var self = this;
    var cycle = self.tech.duration + (self.tech.repeatDelay || 0);
    this.start = performance.now() - (this.pausedAt || 0);
    function tick(now) {
      if (!self.playing) return;
      var elapsed = (now - self.start) % cycle;
      var t = elapsed <= self.tech.duration ? elapsed / self.tech.duration : 1;
      self._render(t);
      self.raf = requestAnimationFrame(tick);
    }
    this.raf = requestAnimationFrame(tick);
  };
  Player.prototype.pause = function () {
    if (!this.playing) return;
    this.playing = false;
    cancelAnimationFrame(this.raf);
    var cycle = this.tech.duration + (this.tech.repeatDelay || 0);
    this.pausedAt = (performance.now() - this.start) % cycle;
  };
  Player.prototype.toggle = function () { this.playing ? this.pause() : this.play(); };
  Player.prototype.destroy = function () { this.playing = false; cancelAnimationFrame(this.raf); };

  /* ============================================================
     Technique data — keyframes authored against the convention
     above. GUARD is the shared fighting-stance base; each pose
     spreads it and overrides only what moves.
     ============================================================ */
  var GUARD = {
    torsoLean: 8, hipRotation: 0,
    lShoulderAngle: 30, lElbowAngle: 135,    // lead hand up and out front
    rShoulderAngle: 6, rElbowAngle: 150,     // rear hand by the chin
    lHipAngle: 15, lKneeAngle: 8,            // front leg
    rHipAngle: -17, rKneeAngle: 2,           // rear leg
    rootX: 0, rootY: 0
  };
  function P(over) {
    var o = {}, k;
    for (k in GUARD) o[k] = GUARD[k];
    for (k in over) o[k] = over[k];
    return o;
  }

  // — Gyaku-Zuki: rear hand drives forward, lead hand snaps to hip
  var GZ_EXT = P({
    torsoLean: 13, hipRotation: 20,
    rShoulderAngle: 90, rElbowAngle: 92,
    lShoulderAngle: -52, lElbowAngle: -50,
    lHipAngle: 19, lKneeAngle: 11, rHipAngle: -21, rKneeAngle: -3,
    rootX: 7, rootY: 2
  });

  // — Mae-Geri: chamber the knee, snap the leg forward, recover
  var MG_CH = P({
    torsoLean: -6, lHipAngle: 74, lKneeAngle: 172, rHipAngle: -6, rKneeAngle: 8,
    lShoulderAngle: 24, lElbowAngle: 150, rShoulderAngle: 0, rElbowAngle: 155, rootX: -2
  });
  var MG_EXT = P({
    torsoLean: -10, lHipAngle: 90, lKneeAngle: 93, rHipAngle: -8, rKneeAngle: 7,
    lShoulderAngle: 18, lElbowAngle: 150, rShoulderAngle: -2, rElbowAngle: 158, rootX: -4
  });

  // — Mawashi-Geri: rear leg whips around, torso counter-leans
  var MW_CH = P({
    torsoLean: -12, hipRotation: -8, rHipAngle: 54, rKneeAngle: 150,
    lHipAngle: 10, lKneeAngle: 6, lShoulderAngle: 34, lElbowAngle: 150,
    rShoulderAngle: -30, rElbowAngle: 120, rootX: -3
  });
  var MW_ST = P({
    torsoLean: -20, hipRotation: -14, rHipAngle: 74, rKneeAngle: 78,
    lHipAngle: 14, lKneeAngle: 2, lShoulderAngle: 40, lElbowAngle: 150,
    rShoulderAngle: -44, rElbowAngle: 110, rootX: -2
  });

  // — Zenkutsu-Dachi: deep front stance, held with a gentle shift.
  // Legs are identical across both poses so the feet stay planted —
  // the "shift" is torso, breath and a small hip rise only.
  var ZEN = P({
    torsoLean: 4,
    lShoulderAngle: 40, lElbowAngle: 104, rShoulderAngle: 40, rElbowAngle: 104,
    lHipAngle: 34, lKneeAngle: -18, rHipAngle: -30, rKneeAngle: -25, rootY: 8
  });
  var ZEN_SHIFT = P({
    torsoLean: 7, hipRotation: 3,
    lShoulderAngle: 44, lElbowAngle: 108, rShoulderAngle: 38, rElbowAngle: 106,
    lHipAngle: 34, lKneeAngle: -18, rHipAngle: -30, rKneeAngle: -25, rootY: 5
  });

  // — Jab-Cross: lead jab returns, rear cross follows the line
  var JAB = P({
    torsoLean: 11, hipRotation: 6, lShoulderAngle: 86, lElbowAngle: 88,
    rShoulderAngle: 6, rElbowAngle: 150, lHipAngle: 18, rootX: 5
  });
  var CROSS = P({
    torsoLean: 14, hipRotation: 20, rShoulderAngle: 90, rElbowAngle: 92,
    lShoulderAngle: -44, lElbowAngle: -44, lHipAngle: 20, lKneeAngle: 11,
    rHipAngle: -20, rKneeAngle: -3, rootX: 8, rootY: 2
  });

  var techniques = [
    {
      id: 'gyaku-zuki',
      name: 'Gyaku-Zuki',
      japaneseScript: '逆突き',
      translation: 'Reverse Punch',
      discipline: 'karate',
      difficulty: 'Beginner',
      duration: 1500, repeatDelay: 520, actionJoint: 'rWrist',
      summary: 'The rear-hand straight punch — and the first lesson in where real power comes from.',
      description: 'Gyaku-zuki is the reverse punch: the striking hand is on the same side as the rear leg. Power is not in the arm — it starts in the floor, runs through a rotating hip, and only arrives at the fist last. The opposite hand pulls sharply to the hip to add to the turn.',
      keyPoints: [
        'Drive from the rear foot — push the ground away.',
        'Rotate the hip before the arm moves.',
        'Pull the hikite hand hard to the hip.',
        'Lock the elbow only at the moment of impact.'
      ],
      hotspots: [
        { at: 'hip', label: 'Hip drive', description: 'The hips rotate first — power starts from the floor, not the arm.' },
        { at: 'rWrist', label: 'Lock-out', description: 'The punching arm extends fully and locks for an instant on impact.' },
        { at: 'lWrist', label: 'Hikite', description: 'The pulling hand snaps back to the hip, feeding the rotation.' }
      ],
      keyframes: [
        { t: 0, easing: 'none', pose: GUARD },
        { t: 0.30, easing: 'powerBurst', pose: GZ_EXT },
        { t: 0.40, easing: 'none', pose: GZ_EXT, showImpact: true, impactJoint: 'rWrist' },
        { t: 1, easing: 'power2.inOut', pose: GUARD }
      ]
    },
    {
      id: 'mae-geri',
      name: 'Mae-Geri',
      japaneseScript: '前蹴り',
      translation: 'Front Kick',
      discipline: 'karate',
      difficulty: 'Beginner',
      duration: 1700, repeatDelay: 520, actionJoint: 'lFoot',
      summary: 'The straight front kick — chamber high, extend fast, recover faster.',
      description: 'Mae-geri is the front snap kick. The knee chambers high and tight before the leg extends, so the kick is fired, not swung. Contact is the ball of the foot. Recovery is as deliberate as the strike — the leg snaps back to chamber before the foot returns to the floor.',
      keyPoints: [
        'Lift the knee high before the leg extends.',
        'Snap from the knee — the hip stays quiet.',
        'Strike with the ball of the foot, toes back.',
        'Re-chamber before setting the foot down.'
      ],
      hotspots: [
        { at: 'lKnee', label: 'Chamber', description: 'The knee lifts high first — never swing the kick up from the hip.' },
        { at: 'lFoot', label: 'Ball of foot', description: 'Contact is the ball of the foot, with the toes pulled back.' },
        { at: 'rFoot', label: 'Base leg', description: 'The supporting foot stays grounded and slightly bent for balance.' }
      ],
      keyframes: [
        { t: 0, easing: 'none', pose: GUARD },
        { t: 0.22, easing: 'power2.out', pose: MG_CH },
        { t: 0.42, easing: 'powerBurst', pose: MG_EXT, showImpact: true, impactJoint: 'lFoot' },
        { t: 0.60, easing: 'power2.in', pose: MG_EXT },
        { t: 0.78, easing: 'power2.out', pose: MG_CH },
        { t: 1, easing: 'power2.inOut', pose: GUARD }
      ]
    },
    {
      id: 'mawashi-geri',
      name: 'Mawashi-Geri',
      japaneseScript: '回し蹴り',
      translation: 'Roundhouse Kick',
      discipline: 'muay-thai',
      difficulty: 'Intermediate',
      duration: 1750, repeatDelay: 520, actionJoint: 'rFoot',
      summary: 'The rear-leg roundhouse — the knee leads, the shin lands.',
      description: 'Mawashi-geri travels in an arc. The knee chambers and leads the kick around the target line; the shin follows last and lands the strike. The torso counter-leans away from the kick to keep balance through the turn, and the base foot pivots so the hip can open fully.',
      keyPoints: [
        'Chamber the knee and let it lead the arc.',
        'Pivot the base foot so the hip can open.',
        'Strike with the shin, not the foot.',
        'Counter-lean the torso to stay balanced.'
      ],
      hotspots: [
        { at: 'rKnee', label: 'Chamber', description: 'The knee leads the kick around — the shin follows it last.' },
        { at: 'rFoot', label: 'Shin contact', description: 'The strike lands with the shin, not the instep or foot.' },
        { at: 'shoulderMid', label: 'Counter-lean', description: 'The torso leans away from the kick to keep balance through the turn.' }
      ],
      keyframes: [
        { t: 0, easing: 'none', pose: GUARD },
        { t: 0.26, easing: 'power2.out', pose: MW_CH },
        { t: 0.46, easing: 'powerBurst', pose: MW_ST, showImpact: true, impactJoint: 'rFoot' },
        { t: 0.62, easing: 'power2.in', pose: MW_ST },
        { t: 0.80, easing: 'power2.out', pose: MW_CH },
        { t: 1, easing: 'power2.inOut', pose: GUARD }
      ]
    },
    {
      id: 'zenkutsu-dachi',
      name: 'Zenkutsu-Dachi',
      japaneseScript: '前屈立ち',
      translation: 'Front Stance',
      discipline: 'karate',
      difficulty: 'Beginner',
      duration: 3600, repeatDelay: 0, actionJoint: null,
      summary: 'The front stance — the rooted base every karate strike is built on.',
      description: 'Zenkutsu-dachi is the long front stance. The front knee bends until it sits over the toes, the rear leg drives straight and rooted, and the weight settles roughly sixty-forty toward the front. It is held, not posed — a quiet, breathing base, not a static shape.',
      keyPoints: [
        'Bend the front knee until it sits over the toes.',
        'Drive the rear leg straight, heel down.',
        'Keep the hips square and roughly level.',
        'Stay long — about two shoulder-widths deep.'
      ],
      hotspots: [
        { at: 'lKnee', label: 'Front knee', description: 'Bent so the knee sits over the toes — never travelling past them.' },
        { at: 'rFoot', label: 'Rear leg', description: 'Driven straight and rooted into the floor, with the heel down.' },
        { at: 'hip', label: 'Level hips', description: 'Weight roughly sixty-forty to the front, hips square to the target.' }
      ],
      keyframes: [
        { t: 0, easing: 'power2.inOut', pose: ZEN },
        { t: 0.5, easing: 'power2.inOut', pose: ZEN_SHIFT },
        { t: 1, easing: 'power2.inOut', pose: ZEN }
      ]
    },
    {
      id: 'jab-cross',
      name: 'Jab–Cross',
      japaneseScript: '1–2',
      translation: 'The One-Two',
      discipline: 'boxing',
      difficulty: 'Beginner',
      duration: 2100, repeatDelay: 480, actionJoint: 'rWrist',
      summary: 'Boxing’s first combination — the jab opens the line, the cross finishes it.',
      description: 'The one-two is the foundation of boxing. The lead-hand jab fires straight and returns first — it measures range and opens the line. The rear-hand cross follows through that same line, turning the hip and rear heel to put the body behind the punch. Both hands return to guard.',
      keyPoints: [
        'Fire the jab straight — it returns before the cross leaves.',
        'Run the cross down the line the jab opened.',
        'Turn the hip and rear heel with the cross.',
        'Return both hands to the guard every time.'
      ],
      hotspots: [
        { at: 'lWrist', label: 'Jab', description: 'The lead hand fires straight, then snaps back to guard first.' },
        { at: 'rWrist', label: 'Cross', description: 'The rear hand follows through the line the jab opened.' },
        { at: 'hip', label: 'Rotation', description: 'The cross turns the hip and rear heel together for power.' }
      ],
      keyframes: [
        { t: 0, easing: 'none', pose: GUARD },
        { t: 0.16, easing: 'powerBurst', pose: JAB, showImpact: true, impactJoint: 'lWrist' },
        { t: 0.32, easing: 'power2.inOut', pose: GUARD },
        { t: 0.54, easing: 'powerBurst', pose: CROSS, showImpact: true, impactJoint: 'rWrist' },
        { t: 0.70, easing: 'power2.in', pose: CROSS },
        { t: 1, easing: 'power2.inOut', pose: GUARD }
      ]
    }
  ];

  /* ---------- static pose SVG — for technique cards ---------- */
  function staticSVG(tech) {
    var t = 0.5;
    for (var i = 0; i < tech.keyframes.length; i++) {
      if (tech.keyframes[i].showImpact) { t = tech.keyframes[i].t; break; }
    }
    var skel = computeSkeleton({ x: VIEW_W / 2 - 22, y: 226 }, poseAt(tech, t));
    return '<svg class="kz-figure" viewBox="0 0 ' + VIEW_W + ' ' + VIEW_H + '" ' +
      'role="img" aria-label="' + tech.name + ' pose" focusable="false">' +
      drawFigure(skel, {}) + '</svg>';
  }

  /* ============================================================
     mountShowcase — tabbed multi-technique stage for the homepage
     ============================================================ */
  function mountShowcase(root, ids) {
    var list = ids.map(function (id) { return byId(id); }).filter(Boolean);
    if (!list.length) return;

    var tablist = root.querySelector('[data-sc-tabs]');
    var stage = root.querySelector('[data-sc-stage]');
    var panel = root.querySelector('[data-sc-panel]');
    if (!tablist || !stage || !panel) return;

    var player = null;

    function panelHTML(tech) {
      var pts = tech.keyPoints.map(function (p) { return '<li>' + p + '</li>'; }).join('');
      return '<p class="sc-jp" aria-hidden="true">' + tech.japaneseScript + '</p>' +
        '<h3 class="sc-name">' + tech.name + '</h3>' +
        '<p class="sc-tr">' + tech.translation + ' · ' + tech.difficulty + '</p>' +
        '<p class="sc-desc">' + tech.summary + '</p>' +
        '<ul class="sc-points">' + pts + '</ul>' +
        '<a class="sc-link" href="technique.html?t=' + tech.id + '">Full breakdown →</a>';
    }
    function select(i, focus) {
      var tabs = tablist.querySelectorAll('.sc-tab');
      for (var j = 0; j < tabs.length; j++) {
        var on = j === i;
        tabs[j].classList.toggle('is-active', on);
        tabs[j].setAttribute('aria-selected', String(on));
        tabs[j].tabIndex = on ? 0 : -1;
      }
      if (player) player.destroy();
      stage.classList.remove('is-in');
      var tech = list[i];
      player = new Player(stage, tech, {});
      panel.innerHTML = panelHTML(tech);
      // re-trigger the fade
      void stage.offsetWidth;
      stage.classList.add('is-in');
      if (focus) tabs[i].focus();
    }

    list.forEach(function (tech, i) {
      var b = document.createElement('button');
      b.className = 'sc-tab';
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      b.tabIndex = i === 0 ? 0 : -1;
      b.innerHTML = '<span class="sc-tab-jp" aria-hidden="true">' + tech.japaneseScript +
        '</span><span class="sc-tab-name">' + tech.name + '</span>';
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('keydown', function (e) {
        var idx = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') idx = (i + 1) % list.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') idx = (i - 1 + list.length) % list.length;
        else if (e.key === 'Home') idx = 0;
        else if (e.key === 'End') idx = list.length - 1;
        if (idx !== null) { e.preventDefault(); select(idx, true); }
      });
      tablist.appendChild(b);
    });
    select(0);
  }

  function byId(id) {
    return techniques.filter(function (t) { return t.id === id; })[0] || null;
  }

  window.KZ = {
    techniques: techniques,
    byId: byId,
    Player: Player,
    staticSVG: staticSVG,
    mountShowcase: mountShowcase,
    reduceMotion: reduceMotion
  };
})();
