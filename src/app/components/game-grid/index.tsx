"use client";

import { useState } from "react";
import { Row, Col, Spin, Alert, Typography, Space, Pagination } from "antd";
import { useGames } from "../../../api/hooks/use-games";
import { GameSingle } from "../game-single";

const { Title, Text } = Typography;

const ITEMS_PER_PAGE = 20;

export function GameGrid() {
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, error } = useGames(currentPage);

  if (isLoading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert
        description={error.message}
        type="error"
        showIcon
        style={{ margin: "24px" }}
      />
    );
  }

  if (!data || !data.items || data.items.length === 0) {
    return (
      <Alert
        description="There are no games available at the moment."
        type="info"
        showIcon
        style={{ margin: "24px" }}
      />
    );
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div style={{ padding: "24px" }}>
      <Space orientation="vertical" size="large" style={{ width: "100%" }}>
        <div>
          <Title level={2}>Games</Title>
          <Text type="secondary">Total: {data.count} games</Text>
        </div>

        <Row gutter={[16, 16]}>
          {data.items.map((game) => (
            <Col key={game.id} xs={24} sm={12} md={12} lg={8} xl={6} xxl={4}>
              <GameSingle game={game} />
            </Col>
          ))}
        </Row>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "24px" }}>
          <Pagination
            current={currentPage}
            total={data.count}
            pageSize={ITEMS_PER_PAGE}
            showSizeChanger={false}
            showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} games`}
            onChange={handlePageChange}
          />
        </div>
      </Space>
    </div>
  );
}