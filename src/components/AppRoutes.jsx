import { Routes, Route } from "react-router-dom";
import Data from "./DataSiswa";
import TambahSiswa from "./TambahSiswa";
import EditSiswa from "./EditSiswa";


function AppRoutes() {
  return (
    <div className="container">
      <div className="card my-5 shadow" >
        <Routes>
          <Route path="/" element={<Data />} />
          <Route path="/tambah-siswa" element={<TambahSiswa />} />
          <Route path="/edit-siswa/:kode_siswa" element={<EditSiswa />} />
        </Routes>
      </div>
    </div>
  );
}

export default AppRoutes;
