import pp from '@/assets/images/defualt-pp-icon.jpg';
import Back from "@/assets/images/orchid-back.jpg";
import menuImages from "@/constants/menuImages";
import { Link, useRouter } from 'expo-router';
import { useState } from "react";
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { Menu_Items, } from '../constants/menuItems';
import { StateChanger } from '../constants/providers';
//import { FlatList } from "react-native-web"

const {gf} = menu
export const val = gf

export const menu = () => {
  // Initialize Router
  const router = useRouter();

  const [menuItems,setMenuItems] = useState(Menu_Items)

  // In menu.js
const toggleMenuItems = (id) => {
  setMenuItems(Menu_Items => Menu_Items.map(MenuItem =>
    MenuItem.id === id ? {...MenuItem, checked: !MenuItem.checked}: MenuItem
  ))

  console.log("Toggling item ID:", id);
}
//to get data to the receiptScreen
  const getSelectedItems = () => {
    return menuItems.filter(item => item.checked);
  }

  const selectedItemsData = getSelectedItems();
 
  const handleCheckout = () => {
        const finalSelectedItems = getSelectedItems(); // Get the absolute latest selection
        const gf = StateChanger(finalSelectedItems)
        console.log('gb :', gf);
     console.log('FINAL SELECTED COUNT:', finalSelectedItems.length);
    console.log('ITEMS TO SEND:', finalSelectedItems);
    return gf
    // Instead of stringifying and putting in the URL:
    // const jsonString = JSON.stringify(finalSelectedItems);
    // const encodedItems = encodeURIComponent(jsonString);
    // router.push(`/receipt?orderItems=${encodedItems}`);

    // Use router.push with a state object:
    // router.push({
    //     pathname: '/receipt',
    //     params: { 
    //         orderItems: finalSelectedItems // Pass the actual JavaScript array here
    //     }
    // });
    };

  //const selectedItemsData = getSelectedItems();
  // const encodedItems = encodeURIComponent(JSON.stringify(selectedItemsData));

  //const receiptPath = `/receipt?orderItems=${encodedItems}`;

  const rendereditem = ({item}) =>(
    <Pressable 
    onPress={() => toggleMenuItems(item.id)} // <--- Pressable is touchable
  >
    <View style= {[styles.row , item.checked && styles.checkedText]}
    > 
    <View style= {styles.menuTextRow}>
      <Text style= {styles.menuItemTitle}>{item.title}</Text>
      <Text style= {styles.menuItemText}>R{item.price}</Text>
    </View>
      <Image
        source={menuImages[item.id - 1]}
        style= {styles.menuImage}
      />
    </View>
    
    </Pressable>
  )

  return (
    <View style={styles.container}>
      
      <ImageBackground
      source = {Back}
      resizeMode="cover"
      style={styles.image}
      >
        <View style={{backgroundColor: 'rgba(0, 0, 0, 0.5)', borderRadius: 20,borderColor:'white', borderWidth:2, marginTop: 45}}>
        <Link href ='/profile' style ={{marginHorizontal: 'auto', marginTop: 20,marginBottom: 20 }}>
        <View style = {styles.m1}>
                    <Image
                      source={pp}
                      style= {styles.menuImage}
                    />
                  </View>
                  </Link>
                  
        <FlatList
            data = {menuItems}
            keyExtractor={(item)=> item.id.toString()}//makes each id and item key
            renderItem={rendereditem}
            //contentContainerStyle={{flexGrow: 1 }}
              //<Link href="/about" asChild>
                
        />
            <Link href="/receipt" style={{marginHorizontal: 'auto',
              
        bottom: 10, // Adjust vertical position from the bottom
        left: 0,
        right: 0,
        marginHorizontal: 'auto',
        maxWidth: 600, // Match list max width if needed
        zIndex: 10,
            }} asChild>
                      <Pressable style={styles.button}  onPress={handleCheckout}>
                        <Text style={styles.btnText}>Checkout({selectedItemsData.length})</Text>
                      </Pressable>
            </Link>
      </View>

      </ImageBackground>
    </View>
  )
}
export default menu

export function getFilteredFruits(AData)
  {
    const filteredFruits = AData.filter(item => item.checked === true);

    // Return the array so it can be used elsewhere
    return filteredFruits;
  }

const styles = StyleSheet.create({
  text:{
    color: 'white',//sets colour of the text applied
    fontSize: 42,//set size of text
    fontWeight: 'bold', //sets the weight of the text
    textAlign:'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingTop: 10,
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
        row: {
             flexDirection: 'row',
             width:'90%',
             maxWidth: 600,
             height: 100,
             margin: 10,
             borderStyle: 'solid',
             borderColor: 'white',
             borderWidth: 1,
             borderRadius:20,
             overflow: 'Hidden',
             marginHorizontal: 'auto',
             backgroundColor: 'rgba(0,0,0,0.5)',
             color:'white',


        },
        menuTextRow: {
            width : '65%',
            paddingTop: 10,
            paddingLeft: 10,
            paddingRight: 5,
            flexGrow: 1,
        },
        menuItemTitle: {
            fontSize: 18,
            textDecorationLine:'underline',
            color:'white',
        },
        menuItemText: {
            color:'white',
        },
        menuImage: {
            width: 100,
            height: 100,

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
    color: 'black',
  },
  button:{
    height:60,
    borderRadius:20,
    borderColor:'white',
    borderWidth:2,
    backgroundColor: 'rgba(255, 255, 255, 0.47)',
    padding: 6,
    margin: 10,
    marginHorizontal:'auto'
  },
  checkedText: {
    backgroundColor: 'rgba(42, 250, 15, 0.47)',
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
    }
})