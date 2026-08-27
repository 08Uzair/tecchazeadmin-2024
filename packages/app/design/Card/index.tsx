import { Pressable, Text, View, StyleSheet } from 'react-native'
import { useRouter } from 'solito/router' 
import { SolitoImage } from 'solito/image'
import CardIcon from '../../assets/CardIcon.png'
import MenuIcon from '../../assets/MenuIcon.png'

type Tasks = {
  _id: string
  title: string
  description: string
  status: string
}

export function TaskCard(props: Tasks) {
  return <DemoCard {...props} />
}

export function DemoCard(props: Tasks) {
  const router = useRouter()

  return (
    <Pressable
      onPress={() => router.push(`/tasks/${props._id}`)}
      style={styles.card}
    >
      {/* Icon Section */}
      <View style={styles.iconContainer}>
        <SolitoImage src={CardIcon} style={styles.icon} alt="task-card-icon" />
      </View>

      {/* Text Content Section */}
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {props.title}
        </Text>
        <Text style={styles.description} numberOfLines={1} ellipsizeMode="tail">
          {props.description}
        </Text>
      </View>

      {/* Menu Icon Section */}
      <View style={styles.menuContainer}>
        <SolitoImage src={MenuIcon} style={styles.menuIcon} alt="menu-icon" />
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderWidth: 2,
    borderColor: '#aaa',
    borderRadius: 8,
    marginBottom: 16,
    maxWidth: 750,
    width: '100%',
    backgroundColor: '#fff',
  },
  iconContainer: {
    marginRight: 16,
  },
  icon: {
    width: 50,
    height: 50,
  },
  textContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  title: {
    fontSize: 16,
    color: '#262626',
    fontFamily: 'Poppins-Regular', // Replace with your font family if needed
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#AEAEB3',
    fontFamily: 'Poppins-Regular', // Replace with your font family if needed
  },
  menuContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
  },
  menuIcon: {
    width: 6,
    height: 50,
  },
})
