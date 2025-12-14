import pp from '@/assets/images/defualt-pp-icon.jpg';
import Back from "@/assets/images/orchid-back.jpg";
import { Link } from 'expo-router';
import { useState } from "react";
import { Image, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { GlobalPeople } from '../constants/providers';
//import allow you to add and work with diffrent native components within react 
const profile = () => {
  // Get initial data inside the component
    const personData = GlobalPeople[0] || { name: "Guest", email: "guest@example.com", password: "hry" }; 

    // 1. FIXED: Use separate state variables for each input
    const [name, setName] = useState(personData.name || '');
    const [email, setEmail] = useState(personData.email || '');
    // Using a separate state for password, initialized as masked
    const [password, setPassword] = useState(personData.password || ''); 

    // Function to handle the form submission (Confirm button)
    const handleConfirm = () => {
        // Here you would typically:
        // 1. Validate 'name', 'email', and 'password'
        // 2. Call an API to update the user profile
        console.log("Updated Profile Data:", { name, email, password });
    }
  return (
    <View style={styles.container}>
      <ImageBackground 
        source={Back}
        resizeMode = "cover"
        style = {styles.backimage}
      >
        <View style={{backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20,borderColor:'white', borderWidth:2}}>
        <View style = {styles.m1}>
              <Image
                source={pp}
                style= {styles.menuImage}
              />
            </View>
            <View style = {styles.m1m}>
                      <Text style = {{fontSize: 32, color: 'white'}}>Profile</Text>
                    </View>
<View>
            <View style = {styles.secCont}>
              <Text  style= {styles.pptext}>
          Name : 
          </Text>
        <TextInput
        style = {styles.input}
        placeholder= {personData.name}
        placeholderTextColor="gray"
        value={name}
        onChangeText={setName}
        />
      </View>
      <View style = {styles.secCont}>
              <Text  style= {styles.pptext}>
          Email : 
          </Text>
        <TextInput
        style = {styles.input}
        placeholder={personData.email}
        placeholderTextColor="gray"
        value={email}
        onChangeText={setEmail}
        />
      </View>
      <View style = {styles.secCont}>
              <Text  style= {styles.pptext}>
          Password : 
          </Text>
        <TextInput
        style = {styles.input}
        placeholder={personData.password}
        placeholderTextColor="gray"
        value={password}
        onChangeText={setPassword}
        />
      </View>
</View>

 <View style ={styles.secCont}>
        <Link href="/menu" style={{marginHorizontal: 'auto', backgroundColor: 'yellow'}} asChild>
                  <Pressable style={styles.buttonR}>
                    <Text style={styles.btnText}>Cancle</Text>
                  </Pressable>
                </Link>
                <Link href="/menu" style={{marginHorizontal: 'auto', backgroundColor: 'green'}} asChild>
                  <Pressable onPress={handleConfirm} style={styles.button}>
                    <Text style={styles.btnText}>Confirm</Text>
                  </Pressable>
                </Link>
      </View>
      </View>
      </ImageBackground>
    </View>
  )
}

export default profile

let styles = StyleSheet.create({
  container : {
    flex: 1,
    flexDirection: 'column',
  },
  menuImage:{
    width: 100,
    height: 100,
    flex: 1,
    justifyContent: 'center',
  },
  text:{
    color: 'white',//sets colour of the text applied
    fontSize: 42,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    marginBottom:20,
  },
  backimage:{
    width: '100%',
    height: '100%',
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  link:{
    color: 'white',//sets colour of the text applied
    fontSize: 21,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    textDecorationLine: 'underline',
    marginTop: 10,
    padding: 4,
    color: 'white',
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
  },
  buttonR:{
    height:60,
    borderRadius:20,
    backgroundColor: 'rgba(238, 10, 10, 0.5)',
    padding: 6,
    margin: 10,
  },
  secCont: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    padding: 10,
    width: '100%',
    maxWidth: 1024,
    marginHorizontal: 'auto',
    pointerEvents: 'auto'//,
    // borderWidth: 1,
    // borderColor:'white'
    },
    m1 : {
      backgroundColor: 'white',
        borderColor: 'white',
        borderWidth: 2,
        borderRadius:100,
        margin: 20,
        overflow: "hidden",
        width: 100,
        height:100,
        marginHorizontal: 'auto'
    },
      input: {
    flex: 1,
    borderColor: 'white',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    fontSize:18,
    minWidth:0,
    color: 'white',
    backgroundColor: 'black'
  },
  pptext: 
  {
    fontWeight: 'bold',
    color: 'white'
  },
   m1m : {
        margin: 20,
        overflow: "hidden",
        marginHorizontal: 'auto'
    },
})