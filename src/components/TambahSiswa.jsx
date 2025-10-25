import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap-icons/font/bootstrap-icons.css';

function TambahSiswa() {
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tgl, setTgl] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [loading, setLoading] = useState(false);
  

  const handleSubmit = (e) => {
    setLoading(true);
    e.preventDefault(); // menghindari aksi default
    axios //mengambil data ke endpoint dengan axios
      .post("http://localhost:3000/api/data-siswa", {
        nama: nama,
        alamat: alamat,
        tgl: tgl,
        jurusan: jurusan,
      })
      .then((resp) => {
        var data = resp.data;
        console.log(data);
        navigate("/");
        alert(data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        // return alert(err.response.data.message);
        return alert("Gagal!");
        
      });
  };

  return (
    <>
      <div className="card-header mb-4">
        <h1>Tambah Siswa</h1>
      </div>
      <div className="fade-in card-body d-flex justify-content-center align-items-center bg-white p-3 border rounded w-50 mx-auto">
        <div className="w-100">
          <form className="" onSubmit={handleSubmit}>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInput"
                onChange={(e) => setNama(e.target.value)}
              />
              <label for="floatingInput">Nama</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInput"
                onChange={(e) => setAlamat(e.target.value)}
              />
              <label for="floatingInput">Alamat</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="date"
                className="form-control"
                id="floatingInput"
                onChange={(e) => setTgl(e.target.value)}
              />
              <label for="floatingInput">Tanggal</label>
            </div>
            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="floatingInput"
                onChange={(e) => setJurusan(e.target.value)}
              />
              <label for="floatingInput">Jurusan</label>
            </div>
            


            <button type="submit" className="btn btn-success w-100">
              Kirim
              {loading && (
                <div className="text-center my-2 ms-1 d-inline">
                  <div className="spinner-border text-danger" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default TambahSiswa;
