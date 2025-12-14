import Back from "@/assets/images/orchid-back.jpg"
import { Link } from "expo-router"
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native'

const about = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
      source = {Back}
      resizeMode="cover"
      style={styles.image}
      >
        <View style ={{borderRadius: 20,borderColor:'white', borderWidth:2, overflow: 'hidden'}}>
      <Text style={styles.text}>Welcome to U-Grow!</Text>
      <Text style={styles.lilText}>We're delighted to have you join our community! 
        At U-Grow, we believe the best food comes straight from the source. 
        Prepare for a shopping experience filled with the freshest fruits and vegetables, picked at the peak of flavor.
        Ready to taste the difference? Start browsing today and fill your basket with garden-fresh goodness!</Text>
</View>
<View>
<Link href="/login" style={{marginHorizontal: 'auto', }} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.btnText}>Join the Family</Text>
          </Pressable>
        </Link>
        <Link href="/menu" style={{marginHorizontal: 'auto', }} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.btnText}>Shop</Text>
          </Pressable>
        </Link>
        </View>
      </ImageBackground>
    </View>
  )
}

export default about

const styles = StyleSheet.create({
  text:{
    color: 'white',//sets colour of the text applied
    fontSize: 42,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingTop:10
  },
  image:{
    width: '100%',
    height: '100%',
    flex: 1,
    justifyContent: 'center',
  },
  container:{
    flex: 1,
    flexDirection: 'column',
  },
  lilText:{
    fontSize:21,
    textAlign: 'center',
    color: 'white',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingBottom:10
  },
  btnText:{
    color: 'white',//sets colour of the text applied
    fontSize: 16,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    justifyContent: 'center',
    //textDecorationLine: 'underline',
    marginTop: 10,
    padding: 4,
    color: 'white',
  },
  button:{
    height:60,
    borderRadius:20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 6,
    margin: 10,
    borderColor:'white',
    borderWidth:2
  },
})
