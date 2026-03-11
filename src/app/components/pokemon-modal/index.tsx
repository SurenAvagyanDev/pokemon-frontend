"use client";

import { Modal, Spin, Alert, Typography, Tag, Space, Row, Col, Descriptions } from "antd";
import { useGame } from "@/api/hooks/use-game";
import { PokemonModel } from "@/api/types/game";

const { Title, Text } = Typography;

interface PokemonModalProps {
  gameId: number;
  gameName: string;
  open: boolean;
  onClose: () => void;
}

export function PokemonModal({ gameId, gameName, open, onClose }: PokemonModalProps) {
  const { data, isLoading, error } = useGame(gameId.toString(), open);

  return (
    <Modal
      title={`Pokemon in ${gameName}`}
      open={open}
      onCancel={onClose}
      footer={null}
      width={1000}
      styles={{ body: { minHeight: "75vh", maxHeight: "75vh", overflowY: "auto", overflowX: "hidden" } }}
    >
      {isLoading && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
          <Spin size="large" />
        </div>
      )}

      {error && (
        <Alert
          description={error.message}
          type="error"
          showIcon
          style={{ margin: "16px 0" }}
        />
      )}

      {data && !isLoading && (
        <Space orientation="vertical" size="large" style={{ width: "100%" }}>
          <div>
            <Text type="secondary">Total: {data.count} Pokemon</Text>
          </div>

          {data.results && data.results.length > 0 ? (
            <Row gutter={[16, 16]}>
              {data.results.map((pokemon: PokemonModel, index: number) => (
                <Col key={`${pokemon.name}-${index}`} xs={24} sm={12} md={12}>
                  <div
                    style={{
                      border: "1px solid #d9d9d9",
                      borderRadius: "8px",
                      padding: "16px",
                      backgroundColor: "#fafafa",
                    }}
                  >
                    <Space direction="vertical" size="small" style={{ width: "100%" }}>
                      <Title level={5} style={{ margin: 0, textTransform: "capitalize" }}>
                        {pokemon.name}
                      </Title>

                      <Descriptions size="small" column={1}>
                        <Descriptions.Item label="Base Experience">
                          {pokemon.base_experience}
                        </Descriptions.Item>
                        <Descriptions.Item label="Height">{pokemon.height}</Descriptions.Item>
                        <Descriptions.Item label="Weight">{pokemon.weight}</Descriptions.Item>
                        <Descriptions.Item label="Types">
                          <Space size="small">
                            {pokemon.types.map((type, typeIndex) => (
                              <Tag key={typeIndex} color="blue">
                                {type.type.name}
                              </Tag>
                            ))}
                          </Space>
                        </Descriptions.Item>
                      </Descriptions>
                    </Space>
                  </div>
                </Col>
              ))}
            </Row>
          ) : (
            <Alert
              description="No Pokemon found for this game."
              type="info"
              showIcon
            />
          )}
        </Space>
      )}
    </Modal>
  );
}
