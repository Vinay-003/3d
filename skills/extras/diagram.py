from manimlib import Scene, Axes, Text, UP, YELLOW, Dot

class Flight(Scene):
    def construct(self):
        axes = Axes(x_range=(0, 4, 1), y_range=(0, 5, 1), width=9, height=5)
        arc = axes.get_graph(lambda x: x*(4-x), color=YELLOW)
        self.add(axes, arc, Dot(axes.c2p(2, 4)), Text("Projectile motion").to_edge(UP))
