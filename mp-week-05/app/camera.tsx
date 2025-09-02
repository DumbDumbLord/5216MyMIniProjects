import React, { useRef, useState } from "react";
import {
    Alert,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";

type Props = {};

export default function CameraScreen(props: Props) {
    const [permission, requestPermission] = useCameraPermissions();
    const [isScanning, setIsScanning] = useState(true);
    const router = useRouter();
    const isFocused = useIsFocused();
    const cameraRef = useRef<CameraView>(null);

    // Permission UI
    if (!permission) {
        return (
            <SafeAreaView style={styles.center}>
                <Text>Requesting camera permission…</Text>
            </SafeAreaView>
        );
    }

    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.center}>
                <Text style={styles.title}>Camera access is needed</Text>
                <TouchableOpacity style={[styles.btn, styles.primary]} onPress={requestPermission}>
                    <Text style={styles.btnText}>Grant permission</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const handleBarCodeScanned = ({ data }: { data: string }) => {
        if (!isScanning || !data) return;

        setIsScanning(false);
        const title = "QR code by zeli0384";

        Alert.alert(
            title,
            data,
            [
                {
                    text: "Cancel",
                    style: "cancel",
                    onPress: () => {
                        setIsScanning(true); // allows continue scanning
                    },
                },
                {
                    text: "Proceed",
                    onPress: () => {
                        router.push({ pathname: "/externalwebview", params: { data } });
                    },
                },
            ],
            { cancelable: false }
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {isFocused && (
                <CameraView
                    ref={cameraRef}
                    style={StyleSheet.absoluteFill}
                    onBarcodeScanned={handleBarCodeScanned}
                    barcodeScannerSettings={{
                        barcodeTypes: ["qr"],
                    }}
                />
            )}

            <View style={styles.overlay}>
                <Text style={styles.overlayTitle}>Point the camera at a QR code</Text>
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[styles.btn, styles.secondary]}
                        onPress={() => setIsScanning(true)}
                    >
                        <Text style={styles.btnText}>Reset</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000" },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
    },
    title: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
    overlay: {
        flex: 1,
        justifyContent: "space-between",
    },
    overlayTitle: {
        marginTop: 24,
        textAlign: "center",
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    footer: {
        flexDirection: "row",
        padding: 16,
        gap: 12,
    },
    btn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
    },
    primary: { backgroundColor: "#2563eb" },
    secondary: { backgroundColor: "#6b7280" },
    btnText: { color: "#fff", fontWeight: "600" },
});
