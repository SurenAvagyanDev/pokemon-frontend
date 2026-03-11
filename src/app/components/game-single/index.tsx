"use client";

import { useState } from "react";
import { Card, Typography, Tag, Space, Button } from "antd";
import { Game } from "@/api/types/game";
import { PokemonModal } from "../pokemon-modal";

const { Title, Text } = Typography;

interface GameSingleProps {
    game: Game;
}

export function GameSingle({ game }: GameSingleProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            <Card
                hoverable
                style={{
                    height: "100%",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
                bodyStyle={{ padding: "16px" }}
            >
                <Space orientation="vertical" size="small" style={{ width: "100%" }}>
                    <Title level={4} style={{ margin: 0 }}>
                        {game.name}
                    </Title>
                    <Tag color="blue">{game.generation}</Tag>
                    <Text type="secondary" style={{ fontSize: "12px" }}>
                        ID: {game.id}
                    </Text>
                    <Button type="primary" onClick={handleOpenModal} block>
                        View Pokemon
                    </Button>
                </Space>
            </Card>

            <PokemonModal
                gameId={game.id}
                gameName={game.name}
                open={isModalOpen}
                onClose={handleCloseModal}
            />
        </>
    );
}
