import React, {useState, useEffect} from "react";
import { View, Text, StyleSheet } from "react-native";
import Label from "../../components/common/Label";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "../../components/specific/styles/style";


export default function Statistiques(){
    const [loading, setLoaging] = useState(true)
    const [stats, setStats] = useState([])


    

    useEffect(()=>{

        setLoaging(true)
        async function Stats() {
        try{
            const data = await AsyncStorage.getItem('list')
            if(data){
                const stats = JSON.parse(data)
                setStats(stats)
            }
        }catch(e){
            console.log('Erreur')
        }finally{
            setLoaging(false)
        }
    }

        Stats()
    }, [stats])

    const total = stats.length;
    const hommes = stats.filter(item => item.genre?.toLowerCase() === "homme").length;
    const femmes = stats.filter(item => item.genre?.toLowerCase() === "femme").length;

    return(
        <>
        <View style={{ backgroundColor: 'blue'}}>
            <View style={{ flexDirection: 'row', justifyContent: 'center', backgroundColor:'blue', paddingHorizontal: 10, paddingVertical:20, alignItems: 'center', marginTop: 50, }}>
                    
                    <View>
        
                        <Label style={styles.titleMain} text={'Statistiques'} />
                    </View>
                </View>
            </View>
            
        <View style={styles.mainContainer}>
            <Label style={styles.Stattitle} text={`Total = ${total}`} />
            <Label style={styles.title} text={`Hommes = ${hommes}`} />
            <Label style={styles.title} text={`Femmes = ${femmes}`} />
        </View>
        </>
    )
}


