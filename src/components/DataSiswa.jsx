import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap-icons/font/bootstrap-icons.css';


function DataSiswa() {
  const [loading, setLoading] = useState(false);
  const [siswa, setSiswa] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setLoading(true);
    axios
      .get("http://localhost:3000/api/data-siswa")
      .then((resp) => {
        console.log(resp.data);
        setSiswa(resp.data);
        setLoading(false);
      })
      .catch((err) => {
        alert(err);
        setLoading(false);
      });
  };

  // Handle Delete
  const handleDelete = async (kode_siswa) => {
    if (window.confirm("Yakin mau hapus ini?")) {
      try {
        await axios.delete(
          `http://localhost:3000/api/data-siswa/${kode_siswa}`
        );
        fetchData();
        alert("Data berhasil dihapus!");
      } catch (err) {
        alert(err);
      }
    }
  };
  // Format Date function
  const formatDate = (dateString) => {
  const date = new Date(dateString);
  
  // Mengambil bagian tahun, bulan, dan tanggal tanpa memperhatikan zona waktu
  const year = date.getFullYear(); // Menggunakan getFullYear() untuk mendapatkan tahun
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Menambahkan 1 karena bulan dimulai dari 0
  const day = String(date.getDate()).padStart(2, '0'); // Menggunakan getDate() untuk mendapatkan hari

  return `${year}-${month}-${day}`;  // Formatkan menjadi YYYY-MM-DD
};

  // Loading Spinner
  if (loading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Main Card */}
      <div className="card shadow-lg border-0">
        <div className="card-header bg-primary text-white text-center">
          <h2>📄 Data Siswa</h2>
        </div>
        <div className="card-body">
          {/* Add Button */}
          <div className="mb-4 d-flex justify-content-end">
            <Link to="/tambah-siswa">
              <button className="btn btn-success">
                <i className="bi bi-person-plus"></i> Tambah Siswa
              </button>
            </Link>
          </div>

          {/* Table Card */}
          <div className="table-responsive">
            <table className="table table-striped table-bordered table-hover text-center align-middle">
              <thead className="table-dark">
                <tr>
                  <th className="fw-bold">Nama Siswa</th>
                  <th className="fw-bold">Alamat</th>
                  <th className="fw-bold">Tanggal</th>
                  <th className="fw-bold">Jurusan</th>
                  <th className="fw-bold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {siswa.map((item) => (
                  <tr key={item.kode_siswa}>
                    <td>{item.nama}</td>
                    <td>{item.alamat}</td>
                    <td>{formatDate(item.tgl)}</td> 
                    <td>{item.jurusan}</td>
                    <td>
                      {/* Edit Button */}
                      <Link to={`/edit-siswa/${item.kode_siswa}`}>
                        <button className="btn btn-warning me-2">
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                      </Link>
                      {/* Delete Button */}
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(item.kode_siswa)}
                      >
                        <i className="bi bi-trash"></i> Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DataSiswa;
