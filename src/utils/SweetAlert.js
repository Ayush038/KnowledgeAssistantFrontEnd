import Swal from "sweetalert2";

export const themedSwal = Swal.mixin({
  background: "linear-gradient(160deg, rgba(36,19,58,0.98), rgba(26,16,39,0.98))",
  color: "#f8fafc",
  confirmButtonColor: "#7dd3fc",
  cancelButtonColor: "#f87171",

  customClass: {
    popup: "swal-popup",
    title: "swal-title",
    htmlContainer: "swal-text",
    confirmButton: "swal-confirm",
  },
});
