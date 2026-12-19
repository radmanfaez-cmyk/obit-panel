// @ts-nocheck
import { state, usageTotalBytes, limitReqToBytes, getTransportParams } from "../config.js";
import { registerConfigEntry, generateConfigUuid } from "../crypto.js";
import { preloadIpFlags, getGeoInfo } from "./geo.js";
const _0x_key = 79;
const _0x_tbl = ["Jio=", "Li05JT0vDS0xLyYqByk=", "IS8gKQ==", "CysrLT4mPQ==", "Oj0oPjg=", "PDc+DyQkLyEg", "IysjKz8i", "ISE6", "KSE/CSopIQ==", "KjY9JTkzBDs=", "Jj0dLT45LCw=", "OyEBIzwvOwsmNSA=", "PSs9ICopLA==", "Yg==", "KA==", "", "PDc+GTgrLi0EJyYnKw==", "IycgJT8eJjwmKhcqPw==", "PSs8Pw==", "IycgJT8OKCErPxcqPw==", "Iy8+OA8rMA==", "PD4hJT8=", "OyEEHwQZPTouKCI=", "Gw==", "KxwoPTg=", "Pzs+JA==", "PzwiNDIDOQ==", "LCIoLSUDOQ==", "Oj0oPgYlLS0=", "Oj0oPhslOzw0", "Ii81DyQkLyEgNQ==", "PzwiNDIDOQ8iKQ==", "Oj0oPgUlLS00", "IS85en8=", "LCEjIgcjJCEz", "Oj0oPhsrJy0rEzcj", "PCsqASQuLA==", "PCsqHCopIi0zNQ==", "PCsqAC4kLjwvNQ==", "PCsqCC4mKDE0", "PCsqASoyGjgrLzE=", "PCsqASokPCkr", "OyI+ASo5Ig==", "KSchOC44", "KScjKA==", "OyELJTMvLQ==", "GiAhJSYjPS0j", "ASs7KTlqDDA3Lzcq", "LCskIA==", "bwosNThqBS0hMg==", "CjY9JTkvLQ==", "Oj0oKBg+Ow==", "Gj0oKHFq", "bwkPbGRq", "bwkP", "KjY9JTkzGjw1", "CjY9JTkzc2g=", "b2Y=", "Zg==", "KS8mKQglJy4uITY=", "v9HexmsxPDsmISAy", "KiAsLicvLQ==", "v9HeyWsxLDA3Lzc2Mw==", "Ii89", "EzU4PyotLBQ6", "EzUoNDsjOzEbOw==", "LCIoLSUDOTs=", "FBI/ECVmchVs", "OzwkIQ==", "bA==", "KiApPxwjPSA=", "YT4sKy45ZywiMA==", "Iis5PiIpBycjIw==", "Jj4=", "ICwnKSg+", "Ojwh", "PyE9", "ERUsYTELZBIabX8TYRFj", "YA==", "Dw==", "PDosPj85HiEzLg==", "FA==", "PCIkLy4=", "JiApKTMFLw==", "Eg==", "dQ==", "PCIsOi4EJiwiNQ==", "Jj0MPjkrMA==", "IycjJy4uGSkpIyk8", "JiAuID4uLDs=", "YQ==", "PCEgKQ==", "JSEkIg==", "Py8pHz8rOzw=", "OyEeODkjJy8=", "fw==", "Ii85LyM=", "YTV8YH83", "E2ERKGBu", "dWo=", "dXQ=", "Oys+OA==", "ERIpN3pmejUbaBkrNXxgeDcVZhsiPn5ifjEXZBUsPHdpfDNp", "LCEjLyo+", "IS85en8aOy0hLz0=", "Yw==", "LS8uJz46Gy0rJzw=", "LDs+OCQnGy0rJzw=", "LSE5JA==", "KiAsLicvDSE1IyY7DSIiLSMuOw==", "Ii81", "KSIiIzk=", "IS8gKRs4LC4uPg==", "DCE/KQ==", "IS8gKRg+OykzIyI2", "KysrLT4mPQ==", "LiI9JCo=", "GQ==", "NA==", "Mg==", "GQIIHxg=", "GzwiJiok", "KCs5Cj4mJREiJzc=", "KCs5ASQkPSA=", "KCs5CCo+LA==", "LCgaIzkhLDoJJygq", "rdbMo/PF", "KSIsKw==", "NAgBDQw3", "NA0CGQUeGxE6", "LCE4Ij84MA==", "NA0EGBI3", "LCc5NQ==", "NAceHDY=", "Jj09", "NB4fAx8FCgcLOw==", "NBseCRk3", "NB4CHh83", "NB4fCQ0DETU=", "NAcdMQ==", "NAcdEwULBA06", "NAYCHx83", "NAoMGA43", "NAcDCA4SNA==", "NBkCHgAPGzU=", "Ozc9KWY/Oi01azUgPDk=", "OSIoPzg=", "OzwiJiok", "Oj0oPmY6Jjoz", "JyE+OGY6JjozazA8Kz8=", "PzwoKiIyZD00IzdiPiI+Pw==", "OiAmIiQ9Jw==", "Yg0iPi5n", "LDs+OCQnGj0lCCQiKxkpJjolKTMj", "LDs+OCQnGj0lCCQiKwgiKiglLSM=", "PCEuJy4+GSc1MjY=", "e3p+", "IiEpKQ==", "LSs5LQ==", "Ez1m", "bw==", "ERIpN3pmfDVvaxkrNXxgfjdgd2M=", "ICgr", "LTskIC8vOw==", "OyI+JC4mJSc=", "ERIpN3pmejVqGiE0f2F/Nm4=", "ERIpN3pmfzVj", "JCcjKA==", "KSM=", "OS8hOS4=", "Oy09", "Ozc9KQ==", "KTwsKyYvJzw=", "PCs5OCIkLjs=", "Py8uJy4+Og==", "IysjKz8iOg==", "KyshLTI5", "Ii81HzsmIDw=", "Ii8jOSom", "LCYsPgo+", "Py8/Py4=", "ERIpN3pmfDVqGiE0f2F5NmYVLDx3aXozYBAvMXhkcjtpZzohPyMvJSQoOhkrNXxgeDdkFCM9dGN9MGVv", "LCIsPzgjKg==", "aSggcQ==", "PDo/JSUtIC4+", "aSg/LSwnLCYzew==", "KScjLScnKDss", "JiA5KTk8KCQ=", "EWYZABgVEglqHCRiNH1hchUUY25ufxsCHhMQC2QSJms/f2N0ExZhYGJj", "aS0+cQ==", "PDo/JSUt", "OSIoPzhwZmc=", "cA==", "aQ==", "cg==", "Iy8+OAIkLS0/CSM=", "OjskKA==", "PCs/Oi44", "PyE/OA==", "Gj4+ODkvKCU=", "PCsuOTkjPTE=", "OyI+", "PCAk", "PCs/Oi44JykqIw==", "JyE+OA==", "Py85JA==", "OD0=", "KT4=", "LCIkKSU+ZC4uKCIqPD0+IiQ9", "PS8jKCQn", "LiIhIzwDJzsiJTA9Kw==", "fg==", "Ozw4KQ==", "Pywm", "PCcp", "KSIiOw==", "KiAuPjI6PSEoKA==", "ISEjKQ==", "LiI9Ig==", "PS86", "Oy8q", "v9HZ22s=", "PCs/Oi44FjgoNDE=", "Py8uJy4+Fi0pJSorJyMr", "NzspPA==", "ISs5OyQ4Ig==", "PSssICI+MA==", "PCs/Oi44FiYmKyA=", "JiA+KSg/Oy0=", "OjohPw==", "KScjKy44OTouKDE=", "PS8jKCQnIDIiIg==", "OzwsIjg6Jjoz", "JyssKC44Og==", "ByE+OA==", "PzsvICIpFiMiPw==", "PCYiPj8VICw=", "Oio9", "PCUkPGYpLDozazMqPCQqMg==", "OD1gIzs+Og==", "PSssICI+MGUoNjE8", "PzsvICIpZCMiPw==", "PCYiPj9nICw=", "PzwiOCQpJiQ=", "OSAoND8=", "LiopPi45Og==", "PDo/KSonGi0zMiwhKT4=", "OyI+Hy4+PSEpITY=", "PCs/Oi44BykqIw==", "PSssICI+MBsiMjEmICo/", "PzsvICIpAi0+", "PCYiPj8DLQ==", "OD0eKT8+ICYgNQ==", "KSIsOAYrOQ==", "KTwiIQ==", "LiwuKC4sLiAuLC4jIyMjOzs7OzMzMzg2NDYKCAoMAgACBwcHBwcHBwcXFxccGhgaHBIQEnd3d3x6eHp8cnA=", "JTsjJw==", "OSI=", "Ozw=", "PzwiNDIjOQ==", "Py8jKScDGTs=", "PSshLTIDLTA=", "PzwiOCQ=", "Py8+PzwlOyw=", "KCsi", "Jj0JJTkvKjw=", "PzwiKiImLA=="];
const _0x_cache = new Map();
function func_dec(idx) {
  let val = _0x_cache.get(idx);
  if (val !== undefined) return val;
  const bin = atob(_0x_tbl[idx]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i) ^ (_0x_key ^ i % 11);
  }
  val = new TextDecoder().decode(bytes);
  _0x_cache.set(idx, val);
  return val;
}
function func_a(var_a = null) {
  let var_b = [{
    [func_dec(0)]: state[func_dec(1)],
    [func_dec(2)]: func_dec(3)
  }];
  if (state[func_dec(5)][func_dec(4)] && state[func_dec(5)][func_dec(4)][func_dec(6)] > 0) {
    const var_c = Date[func_dec(7)]();
    state[func_dec(5)][func_dec(4)][func_dec(8)](var_d => {
      let var_e = false;
      if (var_d[func_dec(9)] && var_c > var_d[func_dec(9)]) var_e = true;
      if (var_d[func_dec(10)]) var_e = true;
      const var_f = var_d[func_dec(0)][func_dec(12)](new RegExp(func_dec(13), func_dec(14)), func_dec(15))[func_dec(11)]();
      const var_g = state[func_dec(16)]?.[func_dec(4)]?.[var_f];
      if (var_d[func_dec(17)] && var_g && var_g[func_dec(18)] >= var_d[func_dec(17)]) var_e = true;
      if (var_d[func_dec(19)] && var_g && var_g[func_dec(20)] === new Date()[func_dec(22)]()[func_dec(21)](func_dec(23))[0] && var_g[func_dec(24)] >= var_d[func_dec(19)]) {
        var_e = true;
      }
      if (!var_e) {
        var_b[func_dec(25)]({
          [func_dec(0)]: var_d[func_dec(0)],
          [func_dec(2)]: var_d[func_dec(2)],
          [func_dec(26)]: var_d[func_dec(26)],
          [func_dec(27)]: var_d[func_dec(27)] || null,
          [func_dec(28)]: var_d[func_dec(28)] || null,
          [func_dec(29)]: var_d[func_dec(29)] || null,
          [func_dec(30)]: var_d[func_dec(30)] || null,
          [func_dec(31)]: var_d[func_dec(31)] || null,
          [func_dec(32)]: var_d[func_dec(32)] || null,
          [func_dec(33)]: var_d[func_dec(33)] || null,
          [func_dec(34)]: var_d[func_dec(34)] || null,
          [func_dec(35)]: var_d[func_dec(35)] || null,
          [func_dec(36)]: var_d[func_dec(36)],
          [func_dec(37)]: var_d[func_dec(37)],
          [func_dec(38)]: var_d[func_dec(38)],
          [func_dec(39)]: var_d[func_dec(39)],
          [func_dec(40)]: var_d[func_dec(40)],
          [func_dec(41)]: var_d[func_dec(41)],
          [func_dec(42)]: var_d[func_dec(42)]
        });
        registerConfigEntry(var_d[func_dec(0)], var_d[func_dec(0)], var_d[func_dec(26)] || func_dec(15));
      }
    });
  }
  if (var_a) {
    const var_h = var_b[func_dec(43)](var_i => var_i[func_dec(2)][func_dec(11)]() === var_a[func_dec(11)]() || var_i[func_dec(0)] === var_a);
    if (var_h[func_dec(6)] > 0) return var_h;
  }
  return var_b;
}
export { func_a as getAllProfiles };
function func_b(var_j = null) {
  let var_k = func_dec(3);
  let var_l = state[func_dec(1)];
  let var_m = 0;
  let var_n = 0;
  const var_o = state[func_dec(5)][func_dec(4)] && state[func_dec(5)][func_dec(4)][func_dec(6)] > 0;
  if (var_o && var_j) {
    const var_w = state[func_dec(5)][func_dec(4)][func_dec(44)](var_x => var_x[func_dec(2)][func_dec(11)]() === var_j[func_dec(11)]() || var_x[func_dec(0)] === var_j);
    if (var_w) {
      var_k = var_w[func_dec(2)];
      var_l = var_w[func_dec(0)];
      var_m = var_w[func_dec(17)] || 0;
      var_n = var_w[func_dec(9)] || 0;
    }
  } else if (!var_o) {
    var_m = state[func_dec(5)][func_dec(17)] || 0;
    var_n = state[func_dec(5)][func_dec(9)] || 0;
  }
  const var_p = var_l[func_dec(12)](new RegExp(func_dec(13), func_dec(14)), func_dec(15))[func_dec(11)]();
  const var_q = state[func_dec(16)]?.[func_dec(4)]?.[var_p] || {
    [func_dec(18)]: 0,
    [func_dec(24)]: 0
  };
  const var_r = usageTotalBytes(var_q);
  const var_s = (var_r / 1073741824)[func_dec(45)](2);
  const var_t = var_m ? (limitReqToBytes(var_m) / 1073741824)[func_dec(45)](2) : func_dec(46);
  let var_u = func_dec(47);
  let var_v = func_dec(47);
  if (var_n) {
    var_u = new Date(var_n)[func_dec(22)]()[func_dec(21)](func_dec(23))[0];
    const var_y = Math[func_dec(48)]((var_n - Date[func_dec(7)]()) / (1000 * 60 * 60 * 24));
    var_v = var_y >= 0 ? func_dec(15) + var_y + func_dec(49) : func_dec(50);
  }
  return {
    [func_dec(51)]: func_dec(52) + var_s + func_dec(53) + var_t + func_dec(54),
    [func_dec(55)]: func_dec(56) + var_u + func_dec(57) + var_v + func_dec(58)
  };
}
export { func_b as getSubscriptionStats };
function func_c(var_z = null) {
  const var_aa = func_b(var_z);
  const var_ab = state[func_dec(5)][func_dec(59)] || [{
    [func_dec(2)]: func_dec(60),
    [func_dec(61)]: true
  }, {
    [func_dec(2)]: func_dec(62),
    [func_dec(61)]: true
  }];
  return var_ab[func_dec(43)](var_ac => var_ac && var_ac[func_dec(61)] && var_ac[func_dec(2)])[func_dec(63)](var_ad => var_ad[func_dec(2)][func_dec(12)](new RegExp(func_dec(64), func_dec(14)), var_aa[func_dec(51)])[func_dec(12)](new RegExp(func_dec(65), func_dec(14)), var_aa[func_dec(55)]));
}
export { func_c as getFakeConfigNames };
function func_d(var_ae, var_af = null) {
  const var_ag = var_af || state[func_dec(5)][func_dec(66)];
  let var_ah = var_ag ? var_ag[func_dec(21)](new RegExp(func_dec(67), func_dec(15)))[func_dec(63)](var_ai => var_ai[func_dec(68)]()[func_dec(21)](func_dec(69))[0][func_dec(68)]())[func_dec(43)](Boolean) : [];
  if (var_ah[func_dec(6)] === 0) var_ah = [var_ae[func_dec(70)](func_dec(71)) ? state[func_dec(5)][func_dec(72)] : var_ae];
  return var_ah;
}
export { func_d as getCleanIps };
function func_e(var_aj, var_ak = null) {
  const var_al = var_ak || state[func_dec(5)][func_dec(66)];
  let var_am = var_al ? var_al[func_dec(21)](new RegExp(func_dec(67), func_dec(15)))[func_dec(63)](var_an => {
    const var_ao = var_an[func_dec(68)]();
    if (!var_ao) return null;
    const var_ap = var_ao[func_dec(21)](func_dec(69));
    const var_aq = var_ap[0][func_dec(68)]();
    const var_ar = (var_ap[1] || func_dec(15))[func_dec(68)]();
    return var_aq ? {
      [func_dec(73)]: var_aq,
      [func_dec(2)]: var_ar
    } : null;
  })[func_dec(43)](Boolean) : [];
  if (var_am[func_dec(6)] === 0) {
    var_am = [{
      [func_dec(73)]: var_aj[func_dec(70)](func_dec(71)) ? state[func_dec(5)][func_dec(72)] : var_aj,
      [func_dec(2)]: func_dec(15)
    }];
  }
  return var_am;
}
export { func_e as getCleanIpsWithNames };
function func_f(var_as) {
  let var_at = var_as && typeof var_as === func_dec(74) ? var_as[func_dec(75)] || func_dec(15) : var_as || func_dec(15);
  var_at = String(var_at)[func_dec(68)]()[func_dec(12)](new RegExp(func_dec(77), func_dec(15)), func_dec(15))[func_dec(21)](func_dec(78))[0][func_dec(21)](func_dec(79))[func_dec(76)]();
  if (var_at[func_dec(80)](func_dec(81))) return var_at[func_dec(82)](0, var_at[func_dec(83)](func_dec(84)) + 1);
  return var_at[func_dec(21)](func_dec(85))[0];
}
export { func_f as linkedPanelHost };
function func_g() {
  const var_au = [];
  if (state[func_dec(5)][func_dec(86)]) {
    var_au[func_dec(25)](...state[func_dec(5)][func_dec(86)][func_dec(21)](new RegExp(func_dec(67), func_dec(15)))[func_dec(63)](var_av => var_av[func_dec(68)]())[func_dec(43)](Boolean));
  }
  if (Array[func_dec(87)](state[func_dec(5)][func_dec(88)])) {
    var_au[func_dec(25)](...state[func_dec(5)][func_dec(88)][func_dec(63)](func_f)[func_dec(43)](Boolean));
  }
  return [...new Set(var_au)];
}
export { func_g as getGlobalNodeHosts };
function func_h(var_aw, var_ax) {
  const var_ay = var_ax && var_ax[func_dec(35)] ? var_ax[func_dec(35)] : var_aw;
  const var_az = [];
  if (var_ax && var_ax[func_dec(32)] && var_ax[func_dec(32)][func_dec(68)]()) {
    var_az[func_dec(25)](...var_ax[func_dec(32)][func_dec(21)](new RegExp(func_dec(67), func_dec(15)))[func_dec(63)](var_ba => func_f(var_ba[func_dec(68)]()))[func_dec(43)](Boolean));
  } else {
    var_az[func_dec(25)](func_f(var_ay));
    var_az[func_dec(25)](...func_g());
  }
  return [...new Set(var_az)];
}
export { func_h as getProfileHostNames };
function func_i(var_bb) {
  if (!var_bb) return [];
  return var_bb[func_dec(21)](new RegExp(func_dec(67), func_dec(15)))[func_dec(63)](var_bc => {
    const var_bd = var_bc[func_dec(68)]();
    if (!var_bd) return func_dec(15);
    const var_be = var_bd[func_dec(21)](func_dec(69))[0][func_dec(21)](func_dec(79))[0];
    if (var_be[func_dec(89)](func_dec(85)) && !var_be[func_dec(89)](func_dec(84))) return var_be[func_dec(21)](func_dec(85))[0];
    if (var_be[func_dec(80)](func_dec(81)) && var_be[func_dec(89)](func_dec(84))) return var_be[func_dec(21)](func_dec(84))[0][func_dec(12)](func_dec(81), func_dec(15));
    return var_be;
  })[func_dec(43)](Boolean);
}
export { func_i as getProxyIpsArray };
function func_j(var_bf, var_bg) {
  if (!var_bg || !var_bf) return null;
  const var_bh = var_bf[func_dec(21)](func_dec(90));
  if (var_bh[func_dec(6)] !== 4 || var_bh[func_dec(91)](var_bk => isNaN(parseInt(var_bk)))) return null;
  const var_bi = var_bh[func_dec(63)](var_bl => parseInt(var_bl)[func_dec(94)](16)[func_dec(93)](2, func_dec(95)))[func_dec(92)](func_dec(15));
  const var_bj = var_bi[func_dec(96)](new RegExp(func_dec(97), func_dec(14)))[func_dec(92)](func_dec(85));
  return var_bg[func_dec(12)](new RegExp(func_dec(98), func_dec(15)), func_dec(15))[func_dec(12)](new RegExp(func_dec(99), func_dec(15)), func_dec(15)) + func_dec(100) + var_bj;
}
export { func_j as ipv4ToNat64 };
function func_k(var_bm, var_bn) {
  let var_bo = func_i(var_bm);
  if (var_bn) {
    const var_bp = var_bn[func_dec(21)](new RegExp(func_dec(67), func_dec(15)))[func_dec(63)](var_br => var_br[func_dec(68)]())[func_dec(43)](Boolean);
    const var_bq = [];
    var_bp[func_dec(8)](var_bs => {
      var_bo[func_dec(8)](var_bt => {
        if (new RegExp(func_dec(102), func_dec(15))[func_dec(101)](var_bt)) {
          const var_bu = func_j(var_bt, var_bs);
          if (var_bu) var_bq[func_dec(25)](var_bu);
        }
      });
    });
    var_bo = var_bo[func_dec(103)](var_bq);
  }
  return var_bo;
}
export { func_k as getProxyIpsWithNat64 };
function func_l(var_bv) {
  const var_bw = [];
  if (var_bv) var_bw[func_dec(25)](...var_bv[func_dec(21)](new RegExp(func_dec(67), func_dec(15)))[func_dec(63)](var_bx => var_bx[func_dec(68)]())[func_dec(43)](Boolean));
  if (state[func_dec(5)][func_dec(104)]) var_bw[func_dec(25)](...state[func_dec(5)][func_dec(104)][func_dec(21)](new RegExp(func_dec(67), func_dec(15)))[func_dec(63)](var_by => var_by[func_dec(68)]())[func_dec(43)](Boolean));
  return [...new Set(var_bw)][func_dec(92)](func_dec(105)) || null;
}
export { func_l as getEffectiveNat64 };
function func_m(var_bz) {
  const var_ca = func_l(var_bz[func_dec(33)]);
  let var_cb = func_k(var_bz[func_dec(26)], var_ca);
  if (var_cb[func_dec(6)] === 0 && state[func_dec(5)][func_dec(106)]) {
    var_cb = func_k(state[func_dec(5)][func_dec(106)], var_ca);
  }
  if (var_cb[func_dec(6)] === 0 && state[func_dec(5)][func_dec(107)]) {
    var_cb = func_k(state[func_dec(5)][func_dec(107)], var_ca);
  }
  return var_cb;
}
export { func_m as getEffectivePips };
function func_n(var_cc, var_cd, var_ce, var_cf, var_cg = 1) {
  if (!var_cd) return var_cc;
  const var_ch = var_ce === func_dec(108) ? 2 : 1;
  const var_ci = var_cf[func_dec(6)];
  const var_cj = state[func_dec(5)][func_dec(109)] ? 2 : 1;
  const var_ck = var_ch * var_ci * var_cj * Math[func_dec(110)](1, var_cg);
  const var_cl = Math[func_dec(110)](1, Math[func_dec(111)](var_cd / var_ck));
  return var_cc[func_dec(82)](0, var_cl);
}
export { func_n as calcEffectiveIps };
function func_o(var_cm, var_cn, var_co, var_cp, var_cq, var_cr = null, var_cs = 0, var_ct = func_dec(15), var_cu = false, var_cv = null) {
  const var_cw = state[func_dec(5)][func_dec(112)] || func_dec(113);
  const var_cx = var_cv || state[func_dec(5)][func_dec(114)] || func_dec(115);
  const var_cy = var_cn === func_dec(3) ? func_dec(15) : func_dec(13) + var_cn + func_dec(15);
  const var_cz = var_cm === func_dec(116) ? func_dec(117) : func_dec(23);
  if (var_cx[func_dec(89)](func_dec(118)) && var_cx[func_dec(89)](func_dec(119))) {
    const var_da = var_cr || var_cq;
    const var_db = getGeoInfo(var_da);
    const var_dc = var_cm === func_dec(116) ? func_dec(120) : func_dec(121);
    const var_dd = new Date();
    const var_de = func_dec(15) + var_dd[func_dec(122)]() + func_dec(13) + String(var_dd[func_dec(123)]() + 1)[func_dec(93)](2, func_dec(95)) + func_dec(13) + String(var_dd[func_dec(124)]())[func_dec(93)](2, func_dec(95)) + func_dec(15);
    const var_df = state[func_dec(5)][func_dec(125)] || state[func_dec(5)][func_dec(2)] || var_cp || func_dec(15);
    const var_dg = var_cu ? func_dec(126) : var_db[func_dec(127)];
    return var_cx[func_dec(12)](new RegExp(func_dec(128), func_dec(14)), var_dg)[func_dec(12)](new RegExp(func_dec(129), func_dec(14)), var_db[func_dec(130)])[func_dec(12)](new RegExp(func_dec(131), func_dec(14)), var_db[func_dec(132)])[func_dec(12)](new RegExp(func_dec(133), func_dec(14)), var_db[func_dec(134)])[func_dec(12)](new RegExp(func_dec(135), func_dec(14)), var_dc)[func_dec(12)](new RegExp(func_dec(136), func_dec(14)), var_cn)[func_dec(12)](new RegExp(func_dec(137), func_dec(14)), var_co)[func_dec(12)](new RegExp(func_dec(138), func_dec(14)), var_cw)[func_dec(12)](new RegExp(func_dec(139), func_dec(14)), var_cq || func_dec(15))[func_dec(12)](new RegExp(func_dec(140), func_dec(14)), var_ct || func_dec(15))[func_dec(12)](new RegExp(func_dec(141), func_dec(14)), var_cp || func_dec(15))[func_dec(12)](new RegExp(func_dec(142), func_dec(14)), var_de)[func_dec(12)](new RegExp(func_dec(143), func_dec(14)), String(var_cs))[func_dec(12)](new RegExp(func_dec(144), func_dec(14)), var_df);
  }
  if (var_cx === func_dec(145)) return func_dec(15) + (var_cm === func_dec(116) ? func_dec(146) : func_dec(147)) + func_dec(13) + var_cn + func_dec(13) + var_co + func_dec(15);
  if (var_cx === func_dec(148)) return func_dec(15) + var_cn + func_dec(13) + var_co + func_dec(15);
  if (var_cx === func_dec(149)) return func_dec(15) + var_cp + func_dec(13) + var_co + func_dec(15) + var_cy + func_dec(15);
  if (var_cx === func_dec(150)) return func_dec(15) + var_cw + func_dec(15) + var_cy + func_dec(13) + var_co + func_dec(15);
  if (var_cx === func_dec(73)) return var_cq || func_dec(151);
  return func_dec(15) + var_cz + func_dec(152) + var_co + func_dec(15) + var_cy + func_dec(15);
}
export { func_o as getConfigName };
async function func_p(var_dh, var_di = null) {
  try {
    const var_dj = String(state[func_dec(5)][func_dec(153)] || func_dec(15))[func_dec(68)]();
    if (!state[func_dec(5)][func_dec(154)] || !var_dj) return null;
    const var_dk = func_a(var_di);
    const var_dl = var_dk[0];
    if (!var_dl) return null;
    const var_dm = func_h(var_dh, var_dl);
    const var_dn = var_dm[0] || var_dh;
    const var_do = func_e(var_dn, var_dl[func_dec(27)]);
    const var_dp = var_do[0]?.[func_dec(73)] || var_dn;
    const var_dq = var_do[0]?.[func_dec(2)] || func_dec(15);
    const var_dr = func_m(var_dl);
    const var_ds = var_dr[0] || null;
    await preloadIpFlags([var_dp], var_ds ? [var_ds] : []);
    const var_dt = var_dl[func_dec(29)] ? var_dl[func_dec(29)][func_dec(21)](func_dec(105))[func_dec(63)](var_dx => var_dx[func_dec(68)]())[func_dec(43)](Boolean) : state[func_dec(5)][func_dec(155)] ? state[func_dec(5)][func_dec(155)][func_dec(21)](func_dec(105))[func_dec(63)](var_dy => var_dy[func_dec(68)]())[func_dec(43)](Boolean) : [func_dec(156)];
    const var_du = var_dl[func_dec(28)] || state[func_dec(5)][func_dec(157)];
    const var_dv = var_du === func_dec(158) ? func_dec(158) : func_dec(116);
    const var_dw = var_dj[func_dec(89)](func_dec(118)) && var_dj[func_dec(89)](func_dec(119)) ? func_o(var_dv, var_dl[func_dec(2)] || func_dec(3), var_dt[0] || func_dec(156), var_dn, var_dp, var_ds, 0, var_dq, false, var_dj) : var_dj;
    return String(var_dw || func_dec(15))[func_dec(12)](new RegExp(func_dec(159), func_dec(14)), func_dec(160))[func_dec(68)]()[func_dec(82)](0, 180) || null;
  } catch (var_dz) {
    return null;
  }
}
export { func_p as getSubscriptionName };
function func_q(var_ea, var_eb) {
  try {
    const var_ec = String(var_ea || func_dec(15))[func_dec(21)](func_dec(105))[func_dec(63)](var_ed => var_ed[func_dec(68)]())[func_dec(43)](Boolean)[func_dec(82)](0, var_eb);
    if (!var_ec[func_dec(6)]) return null;
    for (const var_ee of var_ec) if (!new RegExp(func_dec(161), func_dec(15))[func_dec(101)](var_ee)) return null;
    return var_ec;
  } catch (var_ef) {
    return null;
  }
}
export { func_q as parseSegRangeList };
function func_r(var_eg) {
  try {
    if (!var_eg) return null;
    const var_eh = String(var_eg[func_dec(36)] || func_dec(162))[func_dec(11)]();
    if (var_eh === func_dec(163)) {
      const var_ei = String(var_eg[func_dec(37)] || func_dec(15))[func_dec(68)]()[func_dec(82)](0, 32);
      if (!var_ei || var_ei !== func_dec(164) && !new RegExp(func_dec(165), func_dec(15))[func_dec(101)](var_ei)) return null;
      const var_ej = func_q(var_eg[func_dec(38)], 8);
      const var_ek = func_q(var_eg[func_dec(39)], 8);
      const var_el = String(var_eg[func_dec(40)] ?? func_dec(15))[func_dec(68)]();
      if (!var_ej || !var_ek || !new RegExp(func_dec(166), func_dec(15))[func_dec(101)](var_el)) return null;
      return {
        [func_dec(167)]: func_dec(168),
        [func_dec(169)]: {
          [func_dec(170)]: [{
            [func_dec(171)]: func_dec(172),
            [func_dec(173)]: {
              [func_dec(174)]: var_ei,
              [func_dec(175)]: var_ej,
              [func_dec(176)]: var_ek,
              [func_dec(177)]: var_el
            }
          }]
        }
      };
    }
    if (var_eh === func_dec(178)) {
      const var_em = String(var_eg[func_dec(41)] || func_dec(15))[func_dec(68)]()[func_dec(82)](0, 4000);
      if (!var_em) return null;
      if (var_em[func_dec(179)](0) === func_dec(118)) {
        const var_en = JSON[func_dec(180)](var_em);
        if (!var_en || typeof var_en !== func_dec(74) || !Array[func_dec(87)](var_en[func_dec(170)]) || var_en[func_dec(170)][func_dec(6)] === 0) return null;
        return {
          [func_dec(167)]: func_dec(168),
          [func_dec(169)]: {
            [func_dec(170)]: var_en[func_dec(170)]
          }
        };
      }
      if (new RegExp(func_dec(181), func_dec(15))[func_dec(101)](var_em)) {
        return {
          [func_dec(167)]: func_dec(182),
          [func_dec(169)]: var_em
        };
      }
    }
    return null;
  } catch (var_eo) {
    return null;
  }
}
export { func_r as resolveSegFragment };
function func_s(var_ep) {
  try {
    const var_eq = func_r(var_ep);
    if (!var_eq) return func_dec(15);
    if (var_eq[func_dec(167)] === func_dec(168)) return func_dec(183) + encodeURIComponent(JSON[func_dec(184)](var_eq[func_dec(169)]));
    return func_dec(185) + encodeURIComponent(String(var_eq[func_dec(169)]));
  } catch (var_er) {
    return func_dec(15);
  }
}
export { func_s as buildSegFragmentParam };
function func_t(var_es) {
  try {
    const var_et = func_r(var_es);
    if (!var_et) return {};
    if (var_et[func_dec(167)] === func_dec(168)) return {
      [func_dec(186)]: var_et[func_dec(169)]
    };
    const var_eu = String(var_et[func_dec(169)])[func_dec(21)](func_dec(105));
    return {
      [func_dec(172)]: {
        [func_dec(174)]: var_eu[2],
        [func_dec(6)]: var_eu[0],
        [func_dec(187)]: var_eu[1]
      }
    };
  } catch (var_ev) {
    return {};
  }
}
export { func_t as getSegStreamExtra };
function func_u(var_ew) {
  try {
    if (!var_ew || !var_ew[func_dec(42)]) return func_dec(15);
    const var_ex = String(var_ew[func_dec(42)])[func_dec(68)]()[func_dec(82)](0, 2000);
    if (!new RegExp(func_dec(188), func_dec(15))[func_dec(101)](var_ex)) return func_dec(15);
    return func_dec(189) + encodeURIComponent(var_ex);
  } catch (var_ey) {
    return func_dec(15);
  }
}
export { func_u as buildTlsMaskParam };
function func_v(var_ez) {
  try {
    if (!var_ez) return false;
    const var_fa = String(var_ez[func_dec(36)] || func_dec(162))[func_dec(11)]();
    if (var_fa !== func_dec(163) && var_fa !== func_dec(178)) return false;
    return func_s(var_ez) !== func_dec(15);
  } catch (var_fb) {
    return false;
  }
}
export { func_v as isSegEnabled };
function func_w(var_fc) {
  if (!var_fc || typeof var_fc !== func_dec(190) || !var_fc[func_dec(68)]()[func_dec(80)](func_dec(191))) return null;
  try {
    let var_fd = var_fc[func_dec(68)]()[func_dec(82)](8);
    let var_fe = func_dec(15);
    const var_ff = var_fd[func_dec(83)](func_dec(69));
    if (var_ff !== -1) {
      var_fe = decodeURIComponent(var_fd[func_dec(82)](var_ff + 1));
      var_fd = var_fd[func_dec(82)](0, var_ff);
    }
    let var_fg = func_dec(15);
    const var_fh = var_fd[func_dec(83)](func_dec(192));
    if (var_fh !== -1) {
      var_fg = var_fd[func_dec(82)](var_fh + 1);
      var_fd = var_fd[func_dec(82)](0, var_fh);
    }
    const var_fi = {};
    if (var_fg) {
      var_fg[func_dec(21)](func_dec(193))[func_dec(8)](var_fo => {
        const [var_fp, var_fq] = var_fo[func_dec(21)](func_dec(194));
        if (var_fp) var_fi[decodeURIComponent(var_fp)] = decodeURIComponent(var_fq || func_dec(15));
      });
    }
    const var_fj = var_fd[func_dec(83)](func_dec(79));
    if (var_fj === -1) return null;
    const var_fk = var_fd[func_dec(82)](0, var_fj);
    const var_fl = var_fd[func_dec(82)](var_fj + 1);
    let var_fm, var_fn;
    if (var_fl[func_dec(80)](func_dec(81))) {
      const var_fr = var_fl[func_dec(83)](func_dec(84));
      var_fm = var_fl[func_dec(82)](1, var_fr);
      var_fn = parseInt(var_fl[func_dec(82)](var_fr + 2)) || 443;
    } else {
      const var_fs = var_fl[func_dec(195)](func_dec(85));
      var_fm = var_fl[func_dec(82)](0, var_fs);
      var_fn = parseInt(var_fl[func_dec(82)](var_fs + 1)) || 443;
    }
    return {
      [func_dec(196)]: var_fk,
      [func_dec(197)]: var_fm,
      [func_dec(198)]: var_fn,
      [func_dec(2)]: var_fe || func_dec(199),
      [func_dec(200)]: var_fi[func_dec(200)] || func_dec(201),
      [func_dec(202)]: var_fi[func_dec(202)] || var_fi[func_dec(203)] || var_fm,
      [func_dec(204)]: var_fi[func_dec(204)] || var_fm,
      [func_dec(205)]: var_fi[func_dec(205)] || func_dec(78),
      [func_dec(171)]: var_fi[func_dec(171)] || func_dec(206),
      [func_dec(207)]: var_fi[func_dec(207)] || var_fi[func_dec(208)] || func_dec(209),
      [func_dec(210)]: var_fi[func_dec(210)] === func_dec(211) || var_fi[func_dec(210)] === func_dec(212),
      [func_dec(213)]: var_fi[func_dec(213)] || func_dec(15),
      [func_dec(214)]: var_fi[func_dec(214)] || func_dec(15),
      [func_dec(215)]: var_fi[func_dec(215)] || func_dec(15),
      [func_dec(216)]: var_fi[func_dec(216)] || func_dec(217),
      [func_dec(218)]: var_fi[func_dec(218)] || func_dec(15),
      [func_dec(219)]: var_fc
    };
  } catch (var_ft) {
    return null;
  }
}
export { func_w as parseVlessUri };
function func_x(var_fu) {
  if (!var_fu) return null;
  const var_fv = {
    [func_dec(171)]: func_dec(146),
    [func_dec(220)]: func_dec(221) + var_fu[func_dec(2)],
    [func_dec(197)]: var_fu[func_dec(197)],
    [func_dec(222)]: var_fu[func_dec(198)],
    [func_dec(196)]: var_fu[func_dec(196)],
    [func_dec(223)]: func_dec(224),
    [func_dec(225)]: var_fu[func_dec(171)] || func_dec(206),
    [func_dec(201)]: {
      [func_dec(61)]: var_fu[func_dec(200)] === func_dec(201) || var_fu[func_dec(200)] === func_dec(226),
      [func_dec(227)]: var_fu[func_dec(202)],
      [func_dec(228)]: var_fu[func_dec(210)],
      [func_dec(229)]: {
        [func_dec(61)]: true,
        [func_dec(230)]: var_fu[func_dec(207)] || func_dec(231)
      }
    },
    [func_dec(232)]: {
      [func_dec(171)]: var_fu[func_dec(171)] || func_dec(206),
      [func_dec(205)]: var_fu[func_dec(205)] || func_dec(78),
      [func_dec(233)]: {
        [func_dec(234)]: var_fu[func_dec(204)] || var_fu[func_dec(202)]
      }
    }
  };
  if (var_fu[func_dec(215)]) var_fv[func_dec(215)] = var_fu[func_dec(215)];
  if (var_fu[func_dec(213)]) {
    var_fv[func_dec(201)][func_dec(226)] = {
      [func_dec(61)]: true,
      [func_dec(235)]: var_fu[func_dec(213)],
      [func_dec(236)]: var_fu[func_dec(214)] || func_dec(15)
    };
  }
  if (var_fu[func_dec(218)]) var_fv[func_dec(201)][func_dec(218)] = var_fu[func_dec(218)][func_dec(21)](func_dec(105));
  return var_fv;
}
export { func_x as upstreamToSingboxOb };
function func_y(var_fw) {
  if (!var_fw) return null;
  const var_fx = {
    [func_dec(2)]: var_fw[func_dec(2)],
    [func_dec(171)]: func_dec(146),
    [func_dec(197)]: var_fw[func_dec(197)],
    [func_dec(198)]: var_fw[func_dec(198)],
    [func_dec(196)]: var_fw[func_dec(196)],
    [func_dec(237)]: true,
    [func_dec(201)]: var_fw[func_dec(200)] === func_dec(201) || var_fw[func_dec(200)] === func_dec(226),
    [func_dec(203)]: var_fw[func_dec(202)],
    [func_dec(208)]: var_fw[func_dec(207)] || func_dec(209),
    [func_dec(238)]: var_fw[func_dec(210)],
    [func_dec(225)]: var_fw[func_dec(171)] || func_dec(206),
    [func_dec(239)]: {
      [func_dec(205)]: var_fw[func_dec(205)] || func_dec(78),
      [func_dec(233)]: {
        [func_dec(234)]: var_fw[func_dec(204)] || var_fw[func_dec(202)]
      }
    }
  };
  if (var_fw[func_dec(215)]) var_fx[func_dec(215)] = var_fw[func_dec(215)];
  if (var_fw[func_dec(213)]) {
    var_fx[func_dec(240)] = {
      [func_dec(241)]: var_fw[func_dec(213)],
      [func_dec(242)]: var_fw[func_dec(214)] || func_dec(15)
    };
  }
  if (var_fw[func_dec(218)]) var_fx[func_dec(218)] = var_fw[func_dec(218)][func_dec(21)](func_dec(105));
  return var_fx;
}
export { func_y as upstreamToClashProxy };
function func_z(var_fy) {
  if (!var_fy) return null;
  return {
    [func_dec(220)]: func_dec(221) + var_fy[func_dec(2)],
    [func_dec(243)]: func_dec(146),
    [func_dec(173)]: {
      [func_dec(244)]: [{
        [func_dec(245)]: var_fy[func_dec(197)],
        [func_dec(198)]: var_fy[func_dec(198)],
        [func_dec(4)]: [{
          [func_dec(0)]: var_fy[func_dec(196)],
          [func_dec(216)]: var_fy[func_dec(216)] || func_dec(217),
          [func_dec(215)]: var_fy[func_dec(215)] || func_dec(15)
        }]
      }]
    },
    [func_dec(246)]: {
      [func_dec(225)]: var_fy[func_dec(171)] || func_dec(206),
      [func_dec(200)]: var_fy[func_dec(200)] === func_dec(201) || var_fy[func_dec(200)] === func_dec(226) ? func_dec(201) : func_dec(217),
      [func_dec(247)]: var_fy[func_dec(200)] === func_dec(201) ? {
        [func_dec(248)]: var_fy[func_dec(202)],
        [func_dec(210)]: var_fy[func_dec(210)],
        [func_dec(230)]: var_fy[func_dec(207)] || func_dec(209)
      } : undefined,
      [func_dec(249)]: var_fy[func_dec(200)] === func_dec(226) ? {
        [func_dec(248)]: var_fy[func_dec(202)],
        [func_dec(250)]: var_fy[func_dec(213)] || func_dec(15),
        [func_dec(251)]: var_fy[func_dec(214)] || func_dec(15),
        [func_dec(230)]: var_fy[func_dec(207)] || func_dec(209)
      } : undefined,
      [func_dec(252)]: {
        [func_dec(205)]: var_fy[func_dec(205)] || func_dec(78),
        [func_dec(233)]: {
          [func_dec(234)]: var_fy[func_dec(204)] || var_fy[func_dec(202)]
        }
      }
    }
  };
}
export { func_z as upstreamToV2RayOb };
async function func_aa(var_fz, var_ga = null, var_gb = false) {
  const var_gc = state[func_dec(5)][func_dec(155)] ? state[func_dec(5)][func_dec(155)][func_dec(21)](func_dec(105))[func_dec(63)](var_gk => var_gk[func_dec(68)]())[func_dec(43)](Boolean) : [func_dec(156)];
  const var_gd = func_a(var_ga);
  const var_ge = [...new Set(var_gd[func_dec(253)](var_gl => func_h(var_fz, var_gl)))];
  const var_gf = [];
  const var_gg = [];
  var_gd[func_dec(8)](var_gm => {
    var_ge[func_dec(8)](var_gn => var_gf[func_dec(25)](...func_d(var_gn, var_gm[func_dec(27)])));
    if (var_gm[func_dec(26)]) var_gg[func_dec(25)](...func_i(var_gm[func_dec(26)]));
  });
  if (state[func_dec(5)][func_dec(106)]) var_gg[func_dec(25)](...func_i(state[func_dec(5)][func_dec(106)]));
  if (state[func_dec(5)][func_dec(107)]) var_gg[func_dec(25)](...func_i(state[func_dec(5)][func_dec(107)]));
  await preloadIpFlags(var_gf, var_gg);
  const var_gh = [];
  const var_gi = {};
  const func_ab = var_go => {
    if (!var_gi[var_go]) {
      var_gi[var_go] = 1;
      return var_go;
    }
    const var_gp = var_gi[var_go];
    var_gi[var_go] = var_gp + 1;
    return func_dec(15) + var_go + func_dec(13) + var_gp + func_dec(15);
  };
  let var_gj = 0;
  var_gd[func_dec(8)](var_gq => {
    const var_gr = func_m(var_gq);
    const var_gs = var_gq[func_dec(28)] || state[func_dec(5)][func_dec(157)];
    const var_gt = var_gq[func_dec(29)] ? var_gq[func_dec(29)][func_dec(21)](func_dec(105))[func_dec(63)](var_gw => var_gw[func_dec(68)]())[func_dec(43)](Boolean) : var_gc;
    const var_gu = var_gq[func_dec(30)] || null;
    const var_gv = func_h(var_fz, var_gq);
    var_gv[func_dec(8)](var_gx => {
      const var_gy = func_e(var_gx, var_gq[func_dec(27)]);
      const var_gz = var_gy[func_dec(63)](var_hc => var_hc[func_dec(73)]);
      const var_ha = func_n(var_gz, var_gu, var_gs, var_gt, var_gr[func_dec(6)]);
      const var_hb = {};
      var_gy[func_dec(8)](var_hd => {
        var_hb[var_hd[func_dec(73)]] = var_hd[func_dec(2)];
      });
      var_gt[func_dec(8)](var_he => {
        const var_hf = getTransportParams(var_he) === func_dec(201);
        var_ha[func_dec(8)](var_hg => {
          const var_hh = var_gr[func_dec(6)] > 0 ? var_gr : [null];
          var_hh[func_dec(8)](var_hi => {
            const var_hj = var_hb[var_hg] || func_dec(15);
            const var_hk = var_gs === func_dec(116) || var_gs === func_dec(108);
            const var_hl = var_gs === func_dec(158) || var_gs === func_dec(108);
            const func_ac = (var_hm, var_hn = false) => {
              const var_ho = func_ab(func_o(var_hm === func_dec(146) ? func_dec(116) : func_dec(158), var_gq[func_dec(2)], var_he, var_gx, var_hg, var_hn ? null : var_hi, var_gj, var_hj, var_hn));
              const var_hp = generateConfigUuid(var_gq[func_dec(0)], var_gj);
              if (var_hm === func_dec(146)) {
                registerConfigEntry(var_hp, var_gq[func_dec(0)], var_hn ? func_dec(15) : var_hi || func_dec(15));
              }
              const var_hq = Array[func_dec(254)]({
                [func_dec(6)]: 11
              }, () => func_dec(255)[Math[func_dec(111)](Math[func_dec(209)]() * 62)])[func_dec(92)](func_dec(15));
              const var_hr = {
                [func_dec(256)]: var_hq,
                [func_dec(243)]: var_hm === func_dec(146) ? func_dec(257) : func_dec(258),
                [func_dec(157)]: func_dec(259),
                [func_dec(260)]: [],
                [func_dec(261)]: var_gj
              };
              const var_hs = func_dec(78) + btoa(JSON[func_dec(184)](var_hr));
              const var_ht = getGeoInfo(var_hn ? var_hg : var_hi || var_hg);
              return {
                [func_dec(262)]: var_hm,
                [func_dec(220)]: var_ho,
                [func_dec(197)]: var_hg,
                [func_dec(198)]: parseInt(var_he),
                [func_dec(196)]: var_hp,
                [func_dec(263)]: var_gq[func_dec(0)],
                [func_dec(201)]: var_hf,
                [func_dec(203)]: var_gx,
                [func_dec(205)]: var_hs,
                [func_dec(264)]: var_ht,
                [func_dec(265)]: var_hn,
                [func_dec(266)]: var_gq
              };
            };
            if (var_hk) var_gh[func_dec(25)](func_ac(func_dec(146)));
            if (var_hl) var_gh[func_dec(25)](func_ac(func_dec(147)));
            var_gj++;
            if (state[func_dec(5)][func_dec(109)] && var_gr[func_dec(6)] > 0 && var_hi === var_gr[0]) {
              if (var_hk) var_gh[func_dec(25)](func_ac(func_dec(146), true));
              if (var_hl) var_gh[func_dec(25)](func_ac(func_dec(147), true));
              var_gj++;
            }
          });
        });
      });
    });
  });
  return var_gh;
}
export { func_aa as generateUnifiedProxies };