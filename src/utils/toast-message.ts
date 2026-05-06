import type { SweetAlertIcon } from "sweetalert2";
import Swal from "sweetalert2";

type Paylod = {
  icon: SweetAlertIcon;
  title: string;
  message: string;
};

const generateToastMesage = ({ icon, title, message }: Paylod) => {
  return Swal.fire({
    title: title,
    timer: 1000,
    toast: true,
    position: "top-right",
    showConfirmButton: false,
    text: message,
    icon: icon,
  });
};

export { generateToastMesage };
