import { SolitoImage } from 'solito/image'
import { Link } from 'solito/link'
import logo from '../../assets/logo.png'
import leftArrow from '../../assets/short_left.png'
import home from '../../assets/homeicon.png'
import whiteLogo from '../../assets/white-logo.png'
import { Pressable, Text, View } from 'react-native'

const menuItems = [
  {
    name: 'My Profile',
    icon: 'user',
    path: 'profile',
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
      >
        <path
          d="M21 12C21 13.5913 20.3679 15.1174 19.2426 16.2426C18.1174 17.3679 16.5913 18 15 18C13.4087 18 11.8826 17.3679 10.7574 16.2426C9.63214 15.1174 9 13.5913 9 12C9 10.4087 9.63214 8.88258 10.7574 7.75736C11.8826 6.63214 13.4087 6 15 6C16.5913 6 18.1174 6.63214 19.2426 7.75736C20.3679 8.88258 21 10.4087 21 12Z"
          fill="white"
          fill-opacity="0.4"
        />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M14.388 29.988C6.38775 29.667 0 23.079 0 15C0 6.7155 6.7155 0 15 0C23.2845 0 30 6.7155 30 15C30 23.2845 23.2845 30 15 30H14.7945C14.6585 30 14.523 29.996 14.388 29.988ZM5.3745 24.465C5.26235 24.1429 5.22417 23.7997 5.26281 23.4609C5.30145 23.122 5.4159 22.7963 5.59768 22.5077C5.77946 22.2191 6.0239 21.9752 6.31284 21.7941C6.60179 21.6129 6.92782 21.4992 7.26675 21.4613C13.1138 20.814 16.9222 20.8725 22.7407 21.4748C23.0801 21.5101 23.407 21.6224 23.6964 21.8032C23.9858 21.9839 24.2301 22.2283 24.4108 22.5178C24.5915 22.8072 24.7037 23.1341 24.739 23.4735C24.7742 23.8129 24.7316 24.1558 24.6143 24.4762C27.1081 21.9533 28.5046 18.5475 28.5 15C28.5 7.54425 22.4557 1.5 15 1.5C7.54425 1.5 1.5 7.54425 1.5 15C1.5 18.687 2.97825 22.029 5.3745 24.465Z"
          fill="white"
          fill-opacity="0.4"
        />
      </svg>
    ),
  },
  {
    name: 'All Project',
    icon: 'calendar-week',
    path: 'tasks',
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
      >
        <path
          d="M28.8 0H1.2C0.53625 0 0 0.53625 0 1.2V28.8C0 29.4638 0.53625 30 1.2 30H28.8C29.4638 30 30 29.4638 30 28.8V1.2C30 0.53625 29.4638 0 28.8 0ZM9.6 23.7C9.6 23.865 9.465 24 9.3 24H6.3C6.135 24 6 23.865 6 23.7V6.3C6 6.135 6.135 6 6.3 6H9.3C9.465 6 9.6 6.135 9.6 6.3V23.7ZM16.8 13.2C16.8 13.365 16.665 13.5 16.5 13.5H13.5C13.335 13.5 13.2 13.365 13.2 13.2V6.3C13.2 6.135 13.335 6 13.5 6H16.5C16.665 6 16.8 6.135 16.8 6.3V13.2ZM24 15.9C24 16.065 23.865 16.2 23.7 16.2H20.7C20.535 16.2 20.4 16.065 20.4 15.9V6.3C20.4 6.135 20.535 6 20.7 6H23.7C23.865 6 24 6.135 24 6.3V15.9Z"
          fill="white"
          fill-opacity="0.4"
        />
      </svg>
    ),
  },
  {
    name: ' Notification',
    icon: 'users',
    path: 'team',
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
      >
        <path
          d="M24.7059 10.5882C27.6297 10.5882 30 8.21798 30 5.29412C30 2.37026 27.6297 0 24.7059 0C21.782 0 19.4117 2.37026 19.4117 5.29412C19.4117 8.21798 21.782 10.5882 24.7059 10.5882Z"
          fill="white"
          fill-opacity="0.4"
        />
        <path
          d="M15.8824 5.29406C15.8824 4.03759 16.1524 2.84641 16.6271 1.76465H3.52941C1.58294 1.76465 0 3.34759 0 5.29406V26.4705C0 28.417 1.58294 29.9999 3.52941 29.9999H24.7059C26.6524 29.9999 28.2353 28.417 28.2353 26.4705V13.3729C27.1227 13.8615 25.9211 14.115 24.7059 14.1176C22.3657 14.1176 20.1214 13.188 18.4667 11.5332C16.812 9.8785 15.8824 7.63421 15.8824 5.29406Z"
          fill="white"
          fill-opacity="0.4"
        />
      </svg>
    ),
  },
  {
    name: 'Calender',
    icon: 'user-secret',
    path: 'clients',
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
      >
        <path
          d="M0 25.5C0 28.05 1.95 30 4.5 30H25.5C28.05 30 30 28.05 30 25.5V13.5H0V25.5ZM25.5 3H22.5V1.5C22.5 0.6 21.9 0 21 0C20.1 0 19.5 0.6 19.5 1.5V3H10.5V1.5C10.5 0.6 9.9 0 9 0C8.1 0 7.5 0.6 7.5 1.5V3H4.5C1.95 3 0 4.95 0 7.5V10.5H30V7.5C30 4.95 28.05 3 25.5 3Z"
          fill="white"
          fill-opacity="0.4"
        />
      </svg>
    ),
  },
  {
    name: 'Inbox',
    icon: 'award',
    path: 'projects',
    svg: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M1.66667 0C1.22464 0 0.800716 0.175595 0.488155 0.488155C0.175595 0.800716 0 1.22464 0 1.66667V15C0 15.442 0.175595 15.8659 0.488155 16.1785C0.800716 16.4911 1.22464 16.6667 1.66667 16.6667H3.33333V20C3.3334 20.3296 3.43119 20.6517 3.61433 20.9258C3.79747 21.1998 4.05774 21.4133 4.36224 21.5395C4.66674 21.6656 5.0018 21.6986 5.32505 21.6343C5.64831 21.57 5.94525 21.4113 6.17833 21.1783L10.69 16.6667H20C20.442 16.6667 20.8659 16.4911 21.1785 16.1785C21.4911 15.8659 21.6667 15.442 21.6667 15V1.66667C21.6667 1.22464 21.4911 0.800716 21.1785 0.488155C20.8659 0.175595 20.442 0 20 0H1.66667Z"
          fill="white"
          fill-opacity="0.4"
        />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M8.37158 23.6916C8.42714 23.6405 8.48158 23.5883 8.53492 23.5349L12.0716 19.9999H19.9999C21.326 19.9999 22.5978 19.4731 23.5355 18.5355C24.4731 17.5978 24.9999 16.326 24.9999 14.9999V8.33325H28.3333C28.7753 8.33325 29.1992 8.50885 29.5118 8.82141C29.8243 9.13397 29.9999 9.55789 29.9999 9.99992V23.3333C29.9999 23.7753 29.8243 24.1992 29.5118 24.5118C29.1992 24.8243 28.7753 24.9999 28.3333 24.9999H26.6666V28.3333C26.6665 28.6628 26.5687 28.985 26.3856 29.259C26.2024 29.533 25.9422 29.7466 25.6377 29.8727C25.3332 29.9988 24.9981 30.0318 24.6749 29.9676C24.3516 29.9033 24.0547 29.7446 23.8216 29.5116L19.3099 24.9999H9.99992C9.62003 25.0001 9.2515 24.8704 8.95536 24.6325C8.65922 24.3946 8.45326 24.0626 8.37158 23.6916Z"
          fill="white"
          fill-opacity="0.4"
        />
      </svg>
    ),
  },
]
const handelLogOut = () => {
  localStorage.clear()
  if (typeof window !== 'undefined') {
    window.location.reload()
  }
}
const NavigationMenu: React.FC<{ isOpen: boolean; toggle: () => void }> = ({
  isOpen,
  toggle,
}) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-10 bg-black opacity-50"
          onClick={toggle}
        ></div>
      )}
      <div
        className={`fixed left-0 top-0 flex h-full w-[314px] transform flex-col justify-between px-[40px] py-[58px] text-white transition-transform duration-300 sm:w-[474px] ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } z-20`}
        style={{ backgroundColor: '#262626' }}
      >
        <View>
          <View className="mb-[64px]">
            <Pressable onPress={toggle}>
              <SolitoImage
                src={leftArrow}
                height={44}
                width={44}
                alt="menu icon"
              />
            </Pressable>
          </View>
          <View className="mb-[24px] flex flex-col gap-[50px] ">
            {menuItems.map((item) => (
              <Link href={`/${item.path}`} key={item.name}>
                <div className="hover:text-white" onClick={toggle}>
                  <div className="flex flex-row items-center gap-[30px]">
                    <div>{item.svg}</div>
                    <span className="font-poppins text-lg font-semibold leading-normal text-[#FFFFFF66] hover:text-white">
                      {item.name}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </View>
        </View>
        <div className="flex flex-row justify-between">
          <SolitoImage src={whiteLogo} height={44} width={44} alt="logo" />
          <button
            onClick={() => handelLogOut()}
            className="font-poppins flex items-center justify-center gap-2 rounded-[80px] border-[1.5px] border-white p-[15px_30px] text-right text-base font-semibold leading-normal text-white"
          >
            Sign out
          </button>
        </div>
      </div>
    </>
  )
}

export default NavigationMenu
