// src/data/mahasiswa.ts

export interface Mahasiswa {
  id: number;
  nama: string;
  nim: string;
  jurusan: string;
  fakultas: string;
  angkatan: number;
  ipk: number;
  email: string;
  telepon: string;
  avatar: string;
  status: 'Aktif' | 'Cuti' | 'Lulus';
  favorit: boolean;
}

const dataMahasiswa: Mahasiswa[] = [
  {
    id: 1,
    nama: 'Hafiz Al Fathin',
    nim: '242505040',
    jurusan: 'Sistem Informasi',
    fakultas: 'Komputer',
    angkatan: 2024,
    ipk: 3.75,
    email: 'apisun@student.ac.id',
    telepon: '+62 812-3456-7890',
    avatar: 'https://i.pravatar.cc/150?img=12',
    status: 'Aktif',
    favorit: true,
  },
  {
    id: 2,
    nama: 'Siti Nurhaliza',
    nim: '21101002',
    jurusan: 'Sistem Informasi',
    fakultas: 'Ilmu Komputer',
    angkatan: 2021,
    ipk: 3.89,
    email: 'siti.nurhaliza@student.ac.id',
    telepon: '+62 813-9876-5432',
    avatar: 'https://i.pravatar.cc/150?img=45',
    status: 'Aktif',
    favorit: false,
  },
  {
    id: 3,
    nama: 'Budi Santoso',
    nim: '22101015',
    jurusan: 'Teknik Komputer',
    fakultas: 'Teknik',
    angkatan: 2022,
    ipk: 3.52,
    email: 'budi.santoso@student.ac.id',
    telepon: '+62 857-1111-2222',
    avatar: 'https://i.pravatar.cc/150?img=33',
    status: 'Cuti',
    favorit: false,
  },
];

export default dataMahasiswa;