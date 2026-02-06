import { MenuItem, SectionContent, SiteSettings } from './types';
import breadImg from '@/src/assets/images/bread.jpg';
import grapefruitAdeImg from '@/src/assets/images/grapefruit_ade.jpg';
import dubaiImg from '@/src/assets/images/dubai.jpg';
import outsideImg from '@/src/assets/images/outside.jpg';
import inside1Img from '@/src/assets/images/inside1.jpg';
import inside2Img from '@/src/assets/images/inside2.jpg';
import windowImg from '@/src/assets/images/window.jpg';
import coffeeImg from '@/src/assets/images/coffee.jpg';
import sideRoomImg from '@/src/assets/images/sideroom.jpg';

export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: '명란소금빵',
    engName: 'Pollack Roe Salt Bread',
    description: '수제 명란소스와 마요네즈를 곁들인\n시그니처 소금빵',
    price: '4.5',
    imageUrl: breadImg,
    category: 'Bread'
  },
  {
    id: '2',
    name: '자몽 에이드',
    engName: 'Grapefruit Ade',
    description: '신선한 자몽을 넣어 만든 상큼한 자몽 에이드',
    price: '4.9',
    imageUrl: grapefruitAdeImg,
    category: 'Ade'
  },
  {
    id: '3',
    name: '두바이 쫀득쿠키',
    engName: 'Dubai Chewy Cookie',
    description: '직접 굽고 깐 피스타치오와 찐 카다이프 면으로 만든\n수제 바삭쫀득 디저트',
    price: '5.3',
    imageUrl: dubaiImg,
    category: 'Dessert'
  }
];

export const INITIAL_SECTIONS: SectionContent[] = [
  {
    id: 'hero',
    label: '메인 히어로',
    title: '따뜻한 우리의 안식처',
    subtitle: '우리의 이야기가 이어지는 곳',
    images: [outsideImg, inside1Img]
  },
  {
    id: 'space',
    label: '공간 소개',
    title: '낯선 도심 속에서\n만나는 익숙한 온기',
    subtitle: 'cafe WE는 비워진 마음을 채우고\n나누고 싶은 이야기를 발견하는 섬입니다.',
    section1Title: '공간이 주는 위로',
    section1Body: '나무의 결이 느껴지는 테이블과 창가로 스며드는 은은한 조명은 당신의 생각에 집중할 수 있는 완벽한 몰입의 시간을 선사합니다. 혼자만의 사색이 필요한 순간, cafe WE는 당신의 가장 다정한 아지트가 되어드립니다.',
    slogan: 'Space of comfort',
    section2Title: '진심을 담은 한 잔',
    section2Body: '매일 아침 엄선한 원두를 볶고 정성스럽게 내리는 과정은 저희가 고객님께 전하는 첫 번째 약속입니다. 한 모금의 커피 속에 담긴 진심이 당신의 하루를 조금 더 특별하게 만들 수 있도록 오늘도 최선을 다하고 있습니다.',
    closing: '오늘 하루, 당신의 무거웠던 짐을 잠시 내려두고\n오직 당신만을 위한 향긋한 휴식을 즐겨보세요.',
    linkText: 'WE의 스토리 전체보기',
    images: [windowImg, coffeeImg, inside1Img, inside2Img]
  },
  {
    id: 'nature',
    label: '정원 섹션',
    title: '자연을 품은 유리 정원',
    description: '투명한 천장으로 쏟아지는 사계절의 햇살과\n살아있는 초록 식물들이 어우러진 공간.\n도심 한복판에서 숲속에 있는 듯한 평온함을 경험하세요.',
    imageText: 'Nature Inside',
    stat1Value: '365',
    stat1Label: 'Days of green',
    stat2Value: '100%',
    stat2Label: 'Natural light',
    images: [sideRoomImg]
  },
  {
    id: 'daily_menu_section',
    label: '메뉴 섹션',
    title: 'Daily Menu',
    description: '오직 cafe WE에서만 만날 수 있는 특별한 맛의 기록',
    buttonText: '다른 메뉴 둘러보기',
    images: []
  },
  {
    id: 'visit_info',
    label: '정보 섹션',
    title: 'Visit Us',
    subtitle: 'Find Us',
    infoAddress: '경기도 하남시 창우동',
    infoDetailAddress: '5호선 하남검단산역 인근',
    infoOpen: '월~토: 7:00 - 21:30\n일: 8:30 - 21:00',
    infoContact: '0507-1351-8252',
    images: []
  }
];

export const INITIAL_SETTINGS: SiteSettings = {
  instagramUrl: 'https://instagram.com/cafewe',
  naverBlogUrl: 'https://blog.naver.com/cafewe',
  address: ''
};
