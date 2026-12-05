export default {
  topicNumber: 13,
  title: "Graph and Grid traversal",
  slug: "graph-and-grid-traversal",
  pdfFile: "TCS_NQT_13_Graph_and_Grid_traversal.pdf",
  questions: [
    {
      number: 1,
      title: "Connected Components",
      description:
        "Given an undirected graph with V vertices (numbered 0 to V - 1) and E edges, count the total number of connected components.",
      inputFormat: "First line contains V and E. Next E lines contain two integers u and v denoting an undirected edge.",
      outputFormat: "Print the number of connected components.",
      constraints: "1 <= V <= 10^5, 0 <= E <= 2 * 10^5",
      sampleInput: "5 3\n0 1\n1 2\n3 4",
      sampleOutput: "2",
      javaCode: `import java.util.*;

public class Main {
    private static void bfs(int start, List<List<Integer>> adj, boolean[] vis) {
        Queue<Integer> q = new ArrayDeque<>();
        vis[start] = true;
        q.offer(start);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (!vis[v]) {
                    vis[v] = true;
                    q.offer(v);
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int v = sc.nextInt(), e = sc.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
        for (int i = 0; i < e; i++) {
            int a = sc.nextInt(), b = sc.nextInt();
            adj.get(a).add(b);
            adj.get(b).add(a);
        }
        boolean[] vis = new boolean[v];
        int components = 0;
        for (int i = 0; i < v; i++) {
            if (!vis[i]) {
                components++;
                bfs(i, adj, vis);
            }
        }
        System.out.println(components);
    }
}`,
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
    },
    {
      number: 2,
      title: "Shortest path in undirected graph with unit weights",
      description:
        "Given an unweighted undirected graph with V vertices (0 to V - 1), E edges, and a source vertex src, find the shortest edge-distance from src to every vertex using BFS. Print -1 for unreachable vertices.",
      inputFormat: "First line contains V, E, and source src. Next E lines contain undirected edges u v.",
      outputFormat: "Print V space-separated shortest distances from src.",
      constraints: "1 <= V <= 10^5, 0 <= E <= 2 * 10^5, 0 <= src < V",
      sampleInput: "6 7 0\n0 1\n0 3\n1 2\n3 4\n4 5\n2 5\n1 3",
      sampleOutput: "0 1 2 1 2 3",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int v = sc.nextInt(), e = sc.nextInt(), src = sc.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
        for (int i = 0; i < e; i++) {
            int a = sc.nextInt(), b = sc.nextInt();
            adj.get(a).add(b);
            adj.get(b).add(a);
        }
        int[] dist = new int[v];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new ArrayDeque<>();
        dist[src] = 0;
        q.offer(src);
        while (!q.isEmpty()) {
            int curr = q.poll();
            for (int next : adj.get(curr)) {
                if (dist[next] == -1) {
                    dist[next] = dist[curr] + 1;
                    q.offer(next);
                }
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < v; i++) {
            if (i > 0) sb.append(' ');
            sb.append(dist[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
    },
    {
      number: 3,
      title: "Number of islands",
      description:
        "Given an R x C grid map where '1' represents land and '0' represents water, count the number of islands (connected components of land cells connected horizontally or vertically).",
      inputFormat: "First line contains R and C. Next R lines contain C space-separated integers (0 or 1).",
      outputFormat: "Print the total number of islands.",
      constraints: "1 <= R, C <= 500",
      sampleInput: "4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1",
      sampleOutput: "3",
      javaCode: `import java.util.*;

public class Main {
    private static final int[] DR = {-1, 1, 0, 0};
    private static final int[] DC = {0, 0, -1, 1};

    private static void floodFill(int[][] grid, int sr, int scCol, int r, int c) {
        Queue<int[]> q = new ArrayDeque<>();
        grid[sr][scCol] = 0;
        q.offer(new int[]{sr, scCol});
        while (!q.isEmpty()) {
            int[] cell = q.poll();
            for (int d = 0; d < 4; d++) {
                int nr = cell[0] + DR[d], nc = cell[1] + DC[d];
                if (nr >= 0 && nr < r && nc >= 0 && nc < c && grid[nr][nc] == 1) {
                    grid[nr][nc] = 0;
                    q.offer(new int[]{nr, nc});
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] grid = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) grid[i][j] = sc.nextInt();
        }
        int islands = 0;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                if (grid[i][j] == 1) {
                    islands++;
                    floodFill(grid, i, j, r, c);
                }
            }
        }
        System.out.println(islands);
    }
}`,
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(min(R, C)) for BFS queue",
    },
    {
      number: 4,
      title: "Shortest Distance in a Binary Maze",
      description:
        "Given an N x N binary matrix where 0 denotes a passable cell and 1 denotes a blocked cell, find the minimum number of cells in a clear path from (0, 0) to (N - 1, N - 1) allowing 8-directional moves (horizontal, vertical, diagonal). Print -1 if unreachable.",
      inputFormat: "First line contains integer N. Next N lines contain N space-separated integers (0 or 1).",
      outputFormat: "Print the shortest clear path cell count, or -1 if no path exists.",
      constraints: "1 <= N <= 500",
      sampleInput: "3\n0 0 0\n1 1 0\n1 1 0",
      sampleOutput: "4",
      javaCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[][] grid = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) grid[i][j] = sc.nextInt();
        }
        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) {
            System.out.println(-1);
            return;
        }
        if (n == 1) {
            System.out.println(1);
            return;
        }
        Queue<int[]> q = new ArrayDeque<>();
        grid[0][0] = 1;
        q.offer(new int[]{0, 0, 1});
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int r = cur[0], c = cur[1], dist = cur[2];
            for (int dr = -1; dr <= 1; dr++) {
                for (int dc = -1; dc <= 1; dc++) {
                    if (dr == 0 && dc == 0) continue;
                    int nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) {
                        if (nr == n - 1 && nc == n - 1) {
                            System.out.println(dist + 1);
                            return;
                        }
                        grid[nr][nc] = 1;
                        q.offer(new int[]{nr, nc, dist + 1});
                    }
                }
            }
        }
        System.out.println(-1);
    }
}`,
      timeComplexity: "O(N^2)",
      spaceComplexity: "O(N^2)",
    },
    {
      number: 5,
      title: "Shortest path in DAG",
      description:
        "Given a weighted Directed Acyclic Graph (DAG) with V vertices (0 to V - 1), E directed edges (u, v, weight), and source 0, find the shortest path distance from vertex 0 to every vertex using topological sorting. Print -1 for unreachable vertices.",
      inputFormat: "First line contains V and E. Next E lines contain u v weight.",
      outputFormat: "Print V space-separated shortest distances from vertex 0.",
      constraints: "1 <= V <= 10^4, 0 <= E <= 10^5, 0 <= weight <= 10^4",
      sampleInput: "6 7\n0 1 2\n0 4 1\n4 5 4\n4 2 2\n1 2 3\n2 3 6\n5 3 1",
      sampleOutput: "0 2 3 6 1 5",
      javaCode: `import java.util.*;

public class Main {
    private static void topoDfs(int u, List<List<int[]>> adj, boolean[] vis, Deque<Integer> st) {
        vis[u] = true;
        for (int[] edge : adj.get(u)) {
            if (!vis[edge[0]]) topoDfs(edge[0], adj, vis, st);
        }
        st.push(u);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int v = sc.nextInt(), e = sc.nextInt();
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
        for (int i = 0; i < e; i++) {
            int a = sc.nextInt(), b = sc.nextInt(), w = sc.nextInt();
            adj.get(a).add(new int[]{b, w});
        }
        boolean[] vis = new boolean[v];
        Deque<Integer> topo = new ArrayDeque<>();
        for (int i = 0; i < v; i++) {
            if (!vis[i]) topoDfs(i, adj, vis, topo);
        }

        long inf = Long.MAX_VALUE / 4;
        long[] dist = new long[v];
        Arrays.fill(dist, inf);
        dist[0] = 0;

        while (!topo.isEmpty()) {
            int u = topo.pop();
            if (dist[u] == inf) continue;
            for (int[] edge : adj.get(u)) {
                int next = edge[0], w = edge[1];
                if (dist[u] + w < dist[next]) dist[next] = dist[u] + w;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < v; i++) {
            if (i > 0) sb.append(' ');
            sb.append(dist[i] == inf ? -1 : dist[i]);
        }
        System.out.println(sb.toString());
    }
}`,
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
    },
  ],
};
