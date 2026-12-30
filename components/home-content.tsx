import type { ReactNode } from 'react'
import type { Lang } from '@/lib/site'

const RESUME = '/resume.html'
const GITHUB = 'https://github.com/luwukien'
const EMAIL = 'mailto:luukien2910@gmail.com'

export interface HomeContent {
  labels: { menu: string; language: string; about: string; photo: string }
  nav: { name: string; href: string }[]
  intro: ReactNode[]
  education: { heading: string; title: string; body: string }
  contact: string
  form: {
    name: string
    email: string
    message: string
    send: string
    sending: string
    sent: string
    error: string
  }
}

export const homeContent: Record<Lang, HomeContent> = {
  en: {
    labels: {
      menu: 'Main',
      language: 'Language',
      about: 'About',
      photo: 'Chi Kien Luu, smiling, in a black shirt',
    },
    nav: [
      { name: 'Education', href: '#education' },
      { name: 'Resume', href: RESUME },
      { name: 'Contact', href: '#contact' },
    ],
    intro: [
      'Hello, World! 😉',
      'I’m Kien (a.k.a. luwukien), a curious AI enthusiast who loves diving deep into the technical details. I grew up in a small sedge-weaving village in Vietnam.',
      'I wrote my first Python scripts in 2022, coding along with the YouTube channel Dũng Lại Lập Trình. Today, I’m working to bring AI to production at EGP Vietnam. Before that, I was an AI Engineering Intern at Tinasoft Vietnam.',
      'I’m also a Software Engineering student at FPT University, and I expect to graduate in March 2028. I really love bringing my AI products to real users and solving their pain points.',
      <>
        My projects are in my <a href={RESUME}>resume</a>, and the code is on <a href={GITHUB}>GitHub</a>. The best way
        to reach me is <a href={EMAIL}>email</a>.
      </>,
    ],
    education: {
      heading: 'Education',
      title: 'Software Engineering, FPT University',
      body: 'I was really impressed by the environment at FPT University, so I decided to enroll in 2024. Here, I’ve made many friends and learned a lot about how enterprises work, even before my internship. To be honest, the tuition was very high for my family, but I was lucky to receive a 50% scholarship. With that and my family’s support, I was able to enroll and study here. I’m very grateful for that.',
    },
    contact: 'If you have any questions for me, please send them through the email form below.',
    form: {
      name: 'Name',
      email: 'Your email',
      message: 'Message',
      send: 'Send',
      sending: 'Sending…',
      sent: 'Thanks, I got your message. I’ll reply by email.',
      error: 'Your message wasn’t sent. Please try again, or email me at luukien2910@gmail.com.',
    },
  },
  vi: {
    labels: {
      menu: 'Menu chính',
      language: 'Ngôn ngữ',
      about: 'Giới thiệu',
      photo: 'Chi Kien Luu mỉm cười, mặc áo sơ mi đen',
    },
    nav: [
      { name: 'Học vấn', href: '#education' },
      { name: 'CV', href: RESUME },
      { name: 'Liên hệ', href: '#contact' },
    ],
    intro: [
      'Hello, World! 😉',
      'Tôi là Kiên (hay luwukien), một người đam mê AI và hay tò mò, thích đào sâu vào chi tiết kỹ thuật. Tôi lớn lên ở một làng dệt cói nhỏ ở Việt Nam.',
      'Tôi viết những dòng Python đầu tiên vào năm 2022, vừa xem vừa gõ theo kênh YouTube Dũng Lại Lập Trình. Hiện tại, tôi đang đưa AI vào thực tế tại EGP Việt Nam. Trước đó, tôi là thực tập sinh AI Engineering tại Tinasoft Việt Nam.',
      'Tôi cũng là sinh viên ngành Kỹ thuật phần mềm tại Đại học FPT, dự kiến tốt nghiệp vào tháng 3/2028. Tôi rất thích đưa sản phẩm AI của mình đến với người dùng thật và giải quyết "nỗi đau" của người dùng.',
      <>
        Các dự án của tôi nằm trong <a href={RESUME}>CV</a>, còn code ở trên <a href={GITHUB}>GitHub</a>. Cách tốt nhất
        để liên hệ với tôi là qua <a href={EMAIL}>email</a>.
      </>,
    ],
    education: {
      heading: 'Học vấn',
      title: 'Kỹ thuật phần mềm, Đại học FPT',
      body: 'Tôi rất ấn tượng với môi trường ở Đại học FPT nên đã quyết định nhập học vào năm 2024. Ở đây, tôi có thêm nhiều bạn bè và học được nhiều điều về cách doanh nghiệp làm việc, ngay cả trước kỳ thực tập. Thú thật là học phí của trường rất cao so với điều kiện gia đình tôi, nhưng tôi đã may mắn nhận được học bổng 50%. Nhờ vậy, cùng với sự giúp đỡ của gia đình, tôi đã được nhập học và theo học ở trường. Tôi rất biết ơn điều đó.',
    },
    contact: 'Nếu bạn có câu hỏi nào cho tôi, hãy gửi qua form email bên dưới.',
    form: {
      name: 'Tên',
      email: 'Email của bạn',
      message: 'Lời nhắn',
      send: 'Gửi',
      sending: 'Đang gửi…',
      sent: 'Cảm ơn bạn, tôi đã nhận được lời nhắn và sẽ trả lời qua email.',
      error: 'Lời nhắn chưa gửi được. Bạn thử lại, hoặc viết thẳng cho tôi qua luukien2910@gmail.com.',
    },
  },
}
