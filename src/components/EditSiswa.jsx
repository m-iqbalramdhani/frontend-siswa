import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap-icons/font/bootstrap-icons.css';

function EditSiswa() {
  const { kode_siswa } = useParams(); // Mengambil ID dari URL
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tgl, setTgl] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSiswa();
  }, [kode_siswa]);
  
  const fetchSiswa = async () => {
    try {
      const resp = await axios.get(
        `http://localhost:3000/api/data-siswa/${kode_siswa}`
      );

      
      const data = resp.data;
      setNama(data.nama);
      setAlamat(data.alamat);
      setTgl(data.tgl);
      setJurusan(data.jurusan);
    } catch (err) {
      alert(
        "Gagal mengambil data Siswa: " +
          (err.response?.data?.message || err.message)
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:3000/api/data-siswa/${kode_siswa}`,
        { nama, alamat, tgl, jurusan }
      );
      alert("Siswa berhasil diperbarui!");
      navigate("/"); // Kembali ke halaman daftar film
    } catch (err) {
      console.log(err.response?.data?.message);
      
      alert(
        "Gagal memperbarui Siswa: " +
          (err.response?.data?.message || err.message)
      );
    }
  };

  if (loading) {
    return (
      <div className="text-center my-2 ms-1 d-inline">
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="card-header mb-4">
        <h1>Edit Siswa</h1>
      </div>
      <div className="fade-in card-body d-flex justify-content-center align-items-center bg-white p-3 border rounded w-50 mx-auto">
        <div className="w-100">
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label>Nama</label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group mb-3">
              <label>Alamat</label>
              <input
                type="text"
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group mb-3">
              <label>Tanggal</label>
              <input
                type="date"
                value={tgl}
                onChange={(e) => setTgl(e.target.value)}
                className="form-control"
              />
            </div><div className="form-group mb-3">
              <label>Jurusan</label>
              <input
                type="text"
                value={jurusan}
                onChange={(e) => setJurusan(e.target.value)}
                className="form-control"
              />
            </div>
            <button type="submit" className="btn btn-success w-100">
              Simpan Perubahan
              {loading && (
                <div className="text-center my-2 ms-1 d-inline">
                  <div class="spinner-border text-danger" role="status">
                    <span class="visually-hidden">Loading...</span>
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

export default EditSiswa;
