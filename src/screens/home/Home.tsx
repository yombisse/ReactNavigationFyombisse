import React, { useState, useEffect } from "react";
import { View, FlatList, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Image, Alert } from "react-native";
import Button from "../../components/common/Button";
import Label from "../../components/common/Label";
import Liste from "../../components/specific/home/Liste";
import Icone from "../../components/common/Icon";
// import Icon from 'react-native-vector-icons/FontAwesome'
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "../../components/specific/styles/style";



export default function Home({ navigation }) {

const [tasks, setTasks] = useState([])
const [userData, setUserData] = useState(null)
const [loading, setLoading] = useState(true)

  async function InfosLogin(){
    setUserData(null)

    try{
      const data = await AsyncStorage.getItem('infosLogin')
      if (data){
        const infos = JSON.parse(data)
        setUserData(infos)
      }
    } catch(e){
      console.log('erreur recup info login')
    }
    
  }


  async function ChargerListe() {
    setLoading(true);
    try {
      const data = await AsyncStorage.getItem('list');
      if (data) {
        setTasks(JSON.parse(data));
      }
    } catch (e) {
      console.log('Erreur chargement de la liste des étudiants');
    } finally {
      setLoading(false);
    }
  }

    useEffect(()=>{
      InfosLogin()
      ChargerListe();
    }, [])

  useEffect(() => {
    AsyncStorage.setItem('list',JSON.stringify(tasks));
    console.log(tasks)
  }, [tasks]);


  function Ajouter(etudiant){
    setTasks([...tasks, {...etudiant}]);
  }

    function handleDelete(id) {
        Alert.alert(
            'Confirmation',
            'Voulez-vous vraiment supprimer ?',
            [
            {
                text: 'Non',
                style: 'cancel',
            },
            {
                text: 'Oui',
                onPress: () => {
                setTasks(tasks.filter(task => task.id !== id));
                },
                style: 'destructive',
            },
            ],
            { cancelable: true }
        );
    }; 


  return (
    <>
    <View style={{ backgroundColor: 'blue'}}>
    <View style={{ flexDirection: 'row', justifyContent: 'center', backgroundColor:'blue', paddingHorizontal: 10, paddingVertical:20, alignItems: 'center', marginTop: 50, }}>
            <Button
                onPress={() => navigation.openDrawer()} 
                disabled={false}
                style={{ position: 'absolute', top: 25, left: 22}}
                Children={
                    <Icone nom={'bars'} taille={25} couleur={'white'} onPress={null} />
                }
            />
            
            
            <View>

                <Label style={styles.titleMain} 
                  text={
                    <>
                    
                      {userData ? (
                        
                        <>
                          <Label 
                            style={null}
                            text={
                              <> 
                                Bienvenu {userData.username} !
                              </>
                            }
                          />
                        </>
                      ):(
                        <Label style={null} text={'Bienvenu !'} />
                      )}
                    </>
                  } 
                />
            </View>
        </View>
    </View>
   
    <View style={styles.container}>



        <View style={styles.HomemainContainer}>
            <Label style={styles.title} text={'Liste des étudiants'} />

            <Button 
                onPress={() => navigation.navigate('add-student', { Ajouter})} 
                style={styles.button}
                disabled={false}
                Children={
                    
                    <Icone nom={'plus'} taille={20} couleur={'white'} onPress={null} /> 
                }
            />

            

            
        </View>

      
      { tasks.length === 0 ? (
        <Label text={'Aucun étudiant ajouté pour le moment.'} style={styles.vide} />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => 
              <Liste item={item} onPress={() => handleDelete(item.id)}/>
          }
        />
      )}
    </View>
     </>
  );
}


