import Back from "@/assets/images/orchid-back.jpg";
import { Link, router } from 'expo-router';
import { useState } from "react";
import { Alert, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { authorize } from "../constants/providers";
//import allow you to add and work with diffrent native components within react 

const login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const showAlert = (message) => {
          Alert.alert("Login Error", message, [{ text: "OK" }]);
      };

  const handleLogin = (username,password) => {
        // Here you would:
        // 1. Validate the input (check if fields are empty)
        // 2. Call an Authentication API (e.g., fetch('/api/login', { method: 'POST', body: { username, password } }))
        // 3. Handle success (navigate to '/menu') or failure (show an error message)
        
        
        if (username==="")
          {
            showAlert("Username is required")
          }
          else if (password==="")
          {
            showAlert('Password is required')
          }
          else {
            //console.log('Attempting login with:', { username, password })
            const res = authorize(username,password)
            if (res === true)
          {
            Alert.alert['Login Successful', 'Welcome Back '+username+' :)', 
              [{text: 'Good to be back', onPress: () => router.push('/menu') }]]
            router.push('/menu');
          }
          else showAlert('User is not registered')
          console.log('Attempting login Result: '+res)
        }

        ;
  };

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={Back}
        resizeMode = "cover"
        style = {styles.backimage}
      >
        <View style={{backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20,borderColor:'white', borderWidth:2}}>
        <View style = {styles.m1}>
              <Text style = {{fontSize: 32, color: 'white'}}>Logging In....</Text>
            </View>
<View>
            <View style = {styles.secCont}>
              <Text  style= {styles.pptext}>
          Username : 
          </Text>
        <TextInput
        style = {styles.input}
        placeholder="Enter Username"
        placeholderTextColor="gray"
        value={username}
        onChangeText={setUsername}
        />
      </View>
      <View style = {styles.secCont}>
              <Text  style= {styles.pptext}>
          Password : 
          </Text>
        <TextInput
        style = {styles.input}
        placeholder="Enter Password"
        placeholderTextColor="gray"
        value={password}
        onChangeText={setPassword}
        />
      </View>
</View>
<Text style = {{fontSize: 18, color: 'white', marginHorizontal: 'auto'}}>Not Registered? <Link href='/signin' style = {{textDecorationLine: 'underline'}}>sign up</Link></Text>
 <View style ={styles.secCont}>
        <Link href="/about" style={{marginHorizontal: 'auto', backgroundColor: 'yellow'}} asChild>
                  <Pressable style={styles.buttonR}>
                    <Text style={styles.btnText}>Cancel</Text>
                  </Pressable>
                </Link>
                
                  <Pressable style={styles.button} onPress={() => handleLogin(username, password)}>
                    <Text style={styles.btnText}>Confirm</Text>
                  </Pressable>
                
      </View>
      </View>
      </ImageBackground>
    </View>
  )
}

export default login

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
    backgroundColor: 'rgba(28, 196, 13, 0.5)',
    padding: 6,
    margin: 10,
    marginHorizontal: 'auto',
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
        margin: 20,
        overflow: "hidden",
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
  }
})