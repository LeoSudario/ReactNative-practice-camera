import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert } from "react-native";
// Importando os hooks modernos da Vision Camera
import { Camera, useCameraDevice, useCameraPermission, useMicrophonePermission } from "react-native-vision-camera";
import * as MediaLibrary from "expo-media-library";

export default function App() {
  // 1. Gerenciamento de Permissões
  const { hasPermission: hasCamera, requestPermission: reqCamera } = useCameraPermission();
  const { hasPermission: hasMic, requestPermission: reqMic } = useMicrophonePermission();
  const [mediaLibPermission, reqMediaLib] = MediaLibrary.usePermissions();

  // 2. Configurações da Câmera
  const [cameraPosition, setCameraPosition] = useState("back"); // 'back' ou 'front'
  const device = useCameraDevice(cameraPosition);
  const cameraRef = useRef(null);

  // 3. Estados de Controle (Tarefas e Extras)
  const [flash, setFlash] = useState("off");
  const [isRecording, setIsRecording] = useState(false);
  const [mediaPreview, setMediaPreview] = useState(null); // Guarda a foto tirada para mostrar na tela
  const [mediaType, setMediaType] = useState(null); // 'photo' ou 'video'

  // Solicita as permissões assim que o app abre
  useEffect(() => {
    (async () => {
      if (!hasCamera) await reqCamera();
      if (!hasMic) await reqMic();
      if (!mediaLibPermission?.granted) await reqMediaLib();
    })();
  }, [hasCamera, hasMic, mediaLibPermission]);

  // Se o celular não tiver câmera ou ainda não deu permissão
  if (!device || !hasCamera) {
    return (
      <View style={styles.center}>
        <Text>Aguardando permissões da câmera...</Text>
      </View>
    );
  }

  // --- FUNÇÕES DE AÇÃO ---

  const saveToGallery = async (uri) => {
    try {
      await MediaLibrary.createAssetAsync(uri);
      Alert.alert("Sucesso!", "Salvo na sua galeria.");
    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar na galeria.");
    }
  };

  const takePhoto = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePhoto({ flash: flash });
      const uri = `file://${photo.path}`;
      setMediaPreview(uri);
      setMediaType("photo");
      await saveToGallery(uri);
    }
  };

  const startVideo = () => {
    if (cameraRef.current) {
      setIsRecording(true);
      cameraRef.current.startRecording({
        flash: flash === "auto" ? "off" : flash,
        onRecordingFinished: async (video) => {
          setIsRecording(false);
          const uri = `file://${video.path}`;
          setMediaPreview(uri);
          setMediaType("video");
          await saveToGallery(uri);
        },
        onRecordingError: (error) => {
          setIsRecording(false);
          console.error(error);
        }
      });
    }
  };

  const stopVideo = async () => {
    if (cameraRef.current && isRecording) {
      await cameraRef.current.stopRecording();
    }
  };

  const toggleCamera = () => setCameraPosition(p => p === "back" ? "front" : "back");
  const toggleFlash = () => setFlash(f => f === "off" ? "on" : "off");

  // --- RENDERIZAÇÃO ---

  // Se o usuário tirou foto/vídeo, mostramos o preview ou mensagem de sucesso
  if (mediaPreview) {
    return (
      <View style={styles.container}>
        {mediaType === "photo" ? (
          <Image source={{ uri: mediaPreview }} style={styles.imagePreview} />
        ) : (
          <View style={styles.center}>
            <Text style={{ color: "green", fontSize: 18 }}>Vídeo gravado com sucesso!</Text>
          </View>
        )}
        <TouchableOpacity style={styles.btnVoltar} onPress={() => setMediaPreview(null)}>
          <Text style={styles.btnTextInfo}>Voltar para a Câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Se não tem mídia em preview, mostra a Câmera Nativa em Tempo Real
  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        photo={true}
        video={true}
        audio={true}
      />

      {/* Botões Superiores (Extras) */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.btnExtra} onPress={toggleFlash}>
          <Text style={styles.btnTextInfo}>Flash: {flash}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnExtra} onPress={toggleCamera}>
          <Text style={styles.btnTextInfo}>Girar Lente</Text>
        </TouchableOpacity>
      </View>

      {/* Botões Inferiores (Foto e Vídeo) */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.btnFoto} onPress={takePhoto} disabled={isRecording}>
          <Text style={styles.btnText}>Tirar Foto</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.btnVideo, isRecording && styles.btnGravando]} 
          onPress={isRecording ? stopVideo : startVideo}
        >
          <Text style={styles.btnText}>{isRecording ? "Parar Vídeo" : "Gravar Vídeo"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  imagePreview: { width: "100%", height: "85%", resizeMode: "contain" },
  btnVoltar: { backgroundColor: "white", padding: 15, margin: 20, borderRadius: 10, alignItems: "center" },
  
  topBar: { position: "absolute", top: 60, width: "100%", flexDirection: "row", justifyContent: "space-evenly" },
  bottomBar: { position: "absolute", bottom: 50, width: "100%", flexDirection: "row", justifyContent: "space-evenly" },
  
  btnExtra: { backgroundColor: "rgba(0,0,0,0.6)", padding: 10, borderRadius: 8 },
  btnTextInfo: { color: "white", fontWeight: "bold" },
  
  btnFoto: { backgroundColor: "#2196F3", padding: 20, borderRadius: 30, elevation: 5 },
  btnVideo: { backgroundColor: "purple", padding: 20, borderRadius: 30, elevation: 5 },
  btnGravando: { backgroundColor: "red" }, // Fica vermelho quando grava
  btnText: { color: "white", fontWeight: "bold", fontSize: 16 }
});