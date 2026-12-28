/**
 * ENGLISH TRANSLATION
 * -------------------
 * Keep the keys identical to vi.ts. TypeScript will complain if a key
 * is missing, so nothing can silently fall out of sync.
 */

import { PHI_SHIP_CHU } from "@/lib/phi-ship";
import type { BanDich } from "./vi";

export const en: BanDich = {
  chung: {
    tenShop: "Thach Lan",
    tenDayDu: "Thach Lan Sticky Rice Molds",
    slogan: "Vietnamese sticky rice molds",
    doiTac: `Flat ${PHI_SHIP_CHU.en} delivery across Vietnam. Inspect your parcel before you pay.`,
    dangTai: "Loading…",
    xemThem: "See more",
    quayLai: "Back",
    dong: "Close",
    tatCa: "All",
  },

  dieuHuong: {
    trangChu: "Home",
    sanPham: "Molds",
    huongDan: "How to press",
    gioiThieu: "About",
    lienHe: "Contact",
    gioHang: "Cart",
  },

  camKet: {
    tieuDe: "The Thach Lan promise",
    khongChuyenKhoan: {
      tieuDe: "No prepayment",
      moTa: "Pay only after your order arrives and you have checked it",
    },
    dongGiaShip: {
      tieuDe: `Flat ${PHI_SHIP_CHU.en} shipping`,
      moTa: "One fee per order, however many items, anywhere in Vietnam",
    },
    kiemTraHang: {
      tieuDe: "Inspect before paying",
      moTa: "Open the parcel and check it before handing money to the courier",
    },
    docQuyen: {
      tieuDe: "Our own patterns",
      moTa: "Drawn and sold directly by Thach Lan",
    },
  },

  trangChu: {
    heroNhan: "Thach Lan sticky rice molds",
    heroTieuDe: "Exclusive design\nsticky rice\nmolds",
    heroMoTa:
      "Molds that press sticky rice into lotus, carp, God of Wealth and lettering designs. For offerings, family feasts and boxed sticky rice.",
    heroNutChinh: "See the molds",
    heroNutPhu: "Message us",
    noiBatTieuDe: "Our sticky rice molds",
    noiBatMoTa: "The molds our customers order most",
    tatCaSanPham: "See every mold",
    vaySaoTieuDe: "Why Thach Lan",
    cauChuyenTieuDe: "Our story",
  },

  sanPham: {
    tieuDeTrang: "Sticky rice molds",
    moTaTrang: `Round, God of Wealth, fish and silicone molds. Flat ${PHI_SHIP_CHU.en} delivery per order across Vietnam.`,
    maSanPham: "Product code",
    soMat: "Pattern faces",
    duongKinh: "Diameter",
    chatLieu: "Material",
    hoaVan: "Pattern on each face",
    chonPhienBan: "Options",
    themVaoGio: "Add to cart",
    daThemVaoGio: "Added to cart",
    muaNgay: "Buy now",
    conHang: "In stock",
    hetHang: "Out of stock",
    docQuyen: "Exclusive",
    moi: "New",
    luuY: "Please note",
    moTaSanPham: "Description",
    thongSo: "Specifications",
    sanPhamKhac: "Other molds",
    xemKhuonNay: "See this mold",
    xemKhuonKhac: "Back to all molds",
    khongCoSanPham: "No products in this category yet.",
    tuGia: "From",
    soLuong: "Quantity",
    chuaCoTen: "Name coming soon",
  },

  gioHang: {
    tieuDe: "Your cart",
    trong: "Your cart is empty",
    trongMoTa: "You have not picked a mold yet. Browse the molds to choose one.",
    tiepTucMua: "Keep browsing",
    sanPham: "Product",
    donGia: "Unit price",
    banTheoBo: "Each shell comes with at least one face of the same size",
    thanhTien: "Subtotal",
    xoa: "Remove",
    tamTinh: "Items total",
    phiVanChuyen: "Shipping",
    tongCong: "Total",
    datHang: "Proceed to checkout",
  },

  datHang: {
    tieuDe: "Delivery details",
    moTa: "Tell us where to deliver. You only pay once the parcel arrives and you have checked it.",
    hoTen: "Recipient full name",
    hoTenGoiY: "",
    soDienThoai: "Phone number",
    soDienThoaiGoiY: "",
    diaChi: "Delivery address (new address after the merger)",
    diaChiGoiY: "House number, street, ward or commune",
    tinhThanh: "Province / City",
    ghiChu: "Note for the shop",
    ghiChuGoiY: "For example: deliver during office hours, call before arriving…",
    donHangCuaBan: "Your order",
    xacNhanDatHang: "Place order",
    dangGui: "Sending your order…",
    thanhToanKhiNhan: "Cash on delivery (COD)",
    thanhToanMoTa:
      "We never ask for a bank transfer up front. Pay the courier in cash after you have opened and checked the parcel.",
    loiThieuTen: "Please enter the recipient's name",
    loiSaiSdt: "That phone number does not look right",
    loiThieuDiaChi: "Please enter a delivery address",
    loiGioTrong: "Your cart is empty",
    loiHetHang:
      "{ten} has just sold out. Please remove it from your cart or pick another size.",
    loiKhongDu:
      "We do not have enough of {ten} for the quantity you chose. Please lower the quantity.",
    loiThieuBo:
      "{ten} is sold as a set: each shell needs at least one face of the same size. Please remove it from your cart and add the full set again.",
    loiChung: "Something went wrong. Please try again.",
  },

  thanhCong: {
    tieuDe: "Order placed",
    moTa: "To confirm your order, please message the phone number you ordered with to our Facebook page, Thach Lan.",
    maDon: "Your order code",
    luuMa: "Please keep this code so you can check on your order later.",
    veTrangChu: "Back to home",
    xemThemSanPham: "Browse more molds",
  },

  chanTrang: {
    gioiThieuNgan:
      "Vietnamese-pattern sticky rice molds, designed and sold directly by Thach Lan. Inspect your parcel first, pay afterwards.",
    lienKet: "Links",
    hoTro: "Support",
    lienHe: "Contact",
    banQuyen: "All rights reserved, Thach Lan",
    gioLamViec: "Orders taken 24/7",
    banOnline: "Online nationwide delivery",
  },

  huongDan: {
    tieuDe: "How to press sticky rice",
    moTa: "Choose a mold, press a clear pattern, and look after it",
  },
};
