import type { User, Job, Workshop, CommunityPost } from '@/types';
import { PlaceHolderImages } from './placeholder-images';

export const users: User[] = [
  {
    id: '1',
    name: 'Anita',
    email: 'anita@example.com',
    avatar: PlaceHolderImages.find(img => img.id === 'user-1')?.imageUrl || '',
    skills: ['Menjahit', 'Memasak', 'Desain Grafis'],
    interests: ['Kerajinan tangan', 'Kuliner', 'Fotografi'],
    bio: 'Ibu rumah tangga dengan 2 anak yang hobi membuat kue dan kerajinan tangan. Mencari pekerjaan sampingan yang bisa dikerjakan dari rumah.'
  },
  {
    id: '2',
    name: 'Bunga',
    email: 'bunga@example.com',
    avatar: PlaceHolderImages.find(img => img.id === 'user-2')?.imageUrl || '',
    skills: ['Menulis', 'Pemasaran Digital', 'Manajemen Media Sosial'],
    interests: ['Membaca', 'Blogging', 'Berkebun'],
    bio: 'Seorang mantan jurnalis yang sekarang menjadi ibu rumah tangga. Suka menulis dan ingin memanfaatkan keahliannya untuk mendapatkan penghasilan.'
  },
  {
    id: '3',
    name: 'Citra',
    email: 'citra@example.com',
    avatar: PlaceHolderImages.find(img => img.id === 'user-3')?.imageUrl || '',
    skills: ['Akuntansi', 'Microsoft Excel', 'Administrasi'],
    interests: ['Keuangan', 'Investasi', 'Yoga'],
    bio: 'Lulusan akuntansi yang memilih menjadi ibu rumah tangga. Terampil dalam pengelolaan keuangan dan administrasi.'
  },
];

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Penjahit Pakaian Anak',
    company: 'UMKM Mawar',
    location: 'Bandung',
    category: 'Menjahit',
    type: 'Proyek',
    description: 'Dibutuhkan penjahit untuk proyek pembuatan 20 set pakaian anak. Bahan disediakan. Bisa dikerjakan dari rumah.',
    requirements: ['Bisa menjahit dengan rapi', 'Punya mesin jahit sendiri', 'Tepat waktu'],
    salary: 'Rp 1.500.000 / proyek',
    postedDate: '2024-05-20',
    rating: 4.5
  },
  {
    id: '2',
    title: 'Admin Entri Data Online',
    company: 'Cipta Data Solusi',
    location: 'Remote',
    category: 'Administrasi',
    type: 'Part-time',
    description: 'Melakukan entri data produk ke dalam sistem e-commerce perusahaan. Jam kerja fleksibel, target harian.',
    requirements: ['Teliti dan akurat', 'Bisa mengoperasikan komputer & internet', 'Familiar dengan e-commerce'],
    salary: 'Rp 2.000.000 / bulan',
    postedDate: '2024-05-18',
    rating: 4.2
  },
  {
    id: '3',
    title: 'Pembuat Kue Kering Lebaran',
    company: 'Dapur Bunda',
    location: 'Jakarta',
    category: 'Memasak',
    type: 'Proyek',
    description: 'Mencari partner untuk memproduksi aneka kue kering untuk pesanan Lebaran. Sistem bagi hasil.',
    requirements: ['Berpengalaman membuat kue kering', 'Memiliki oven dan peralatan lengkap', 'Menjaga kualitas dan kebersihan'],
    salary: 'Bagi hasil',
    postedDate: '2024-05-15',
    rating: 4.8
  },
  {
    id: '4',
    title: 'Content Writer untuk Blog Parenting',
    company: 'Parentingly',
    location: 'Remote',
    category: 'Menulis',
    type: 'Part-time',
    description: 'Menulis 2 artikel per minggu seputar dunia parenting. Tema disediakan.',
    requirements: ['Suka menulis', 'Memahami dunia parenting', 'Bisa menulis dengan gaya santai dan informatif'],
    salary: 'Rp 100.000 / artikel',
    postedDate: '2024-05-12',
    rating: 4.6
  }
];

export const workshops: Workshop[] = [
  {
    id: '1',
    title: 'Dasar-Dasar Pemasaran Digital',
    mentor: 'Bunga Lestari',
    category: 'Pemasaran',
    date: '2024-06-10',
    description: 'Pelajari cara memasarkan produk Anda secara online melalui media sosial dan mesin pencari. Cocok untuk pemula.',
    materials: [
      { type: 'video', title: 'Sesi 1: Pengenalan Digital Marketing', url: '#' },
      { type: 'pdf', title: 'E-book: Strategi Konten Medsos', url: '#' }
    ],
    registeredUsers: 15,
    maxUsers: 30,
    rating: 4.9
  },
  {
    id: '2',
    title: 'Workshop Menjahit Dompet Kanvas',
    mentor: 'Anita Wati',
    category: 'Menjahit',
    date: '2024-06-12',
    description: 'Belajar membuat dompet kanvas yang cantik dan fungsional, dari pola hingga jahitan akhir. Semua level diterima.',
    materials: [
      { type: 'video', title: 'Video Tutorial Lengkap', url: '#' },
      { type: 'pdf', title: 'Pola Dompet Siap Cetak', url: '#' }
    ],
    registeredUsers: 25,
    maxUsers: 25,
    rating: 4.7
  },
  {
    id: '3',
    title: 'Menulis Kreatif untuk Blog & Bisnis',
    mentor: 'Diana Sari',
    category: 'Menulis',
    date: '2024-06-15',
    description: 'Asah kemampuan menulismu untuk membuat konten yang menarik dan menjual. Cocok untuk blogger dan pemilik usaha.',
    materials: [
      { type: 'text', title: 'Materi: Teknik Storytelling', url: '#' },
      { type: 'video', title: 'Sesi 2: Menemukan Suara Tulisanmu', url: '#' }
    ],
    registeredUsers: 18,
    maxUsers: 40,
    rating: 4.8
  }
];

export const communityPosts: CommunityPost[] = [
  {
    id: '1',
    user: { id: '2', name: 'Bunga', avatar: PlaceHolderImages.find(img => img.id === 'user-2')?.imageUrl || '' },
    date: '2024-05-21',
    title: 'Bagaimana cara memulai bisnis katering rumahan?',
    content: 'Halo moms, saya berencana memulai bisnis katering kecil-kecilan dari rumah. Ada yang punya pengalaman? Mohon sharing tipsnya dong, terutama soal manajemen modal dan pemasaran awal. Terima kasih!',
    comments: [
      { id: 'c1', user: { id: '3', name: 'Citra', avatar: PlaceHolderImages.find(img => img.id === 'user-3')?.imageUrl || '' }, date: '2024-05-21', content: 'Wah ide bagus mbak Bunga! Kalau soal modal, coba catat semua pengeluaran sekecil apapun. Untuk pemasaran, bisa mulai dari grup WA tetangga atau teman-teman arisan.' },
      { id: 'c2', user: { id: '1', name: 'Anita', avatar: PlaceHolderImages.find(img => img.id === 'user-1')?.imageUrl || '' }, date: '2024-05-22', content: 'Betul kata mbak Citra. Jangan lupa test food dulu ke orang terdekat untuk dapat masukan. Semangat ya!' }
    ]
  },
  {
    id: '2',
    user: { id: '1', name: 'Anita', avatar: PlaceHolderImages.find(img => img.id === 'user-1')?.imageUrl || '' },
    date: '2024-05-19',
    title: 'Sharing hasil jahitan perdana dari workshop MomSkill',
    content: 'Senang banget akhirnya bisa menyelesaikan dompet kanvas dari workshop kemarin. Ini hasilnya, masih belum sempurna tapi bangga sama diri sendiri. Terima kasih MomSkill dan mentor!',
    comments: [
      { id: 'c3', user: { id: '2', name: 'Bunga', avatar: PlaceHolderImages.find(img => img.id === 'user-2')?.imageUrl || '' }, date: '2024-05-19', content: 'Keren banget mbak Anita! Rapi lho jahitannya.' }
    ]
  }
];
